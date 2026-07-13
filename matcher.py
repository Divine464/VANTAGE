import re
import math
from collections import Counter

# Skill Taxonomy grouped by category (General-Purpose and Tech)
SKILL_TAXONOMY = {
    "Languages": [
        "python", "javascript", "typescript", "java", "c\\+\\+", "c#", "go", "rust", 
        "ruby", "php", "sql", "html", "css", "kotlin", "swift", "scala", "r"
    ],
    "Frameworks & Libraries": [
        "react", "angular", "vue", "next\\.js", "django", "flask", "fastapi", "spring boot", 
        "node\\.js", "express", "rails", "asp\\.net", "flutter", "react native", "tensorflow", 
        "pytorch", "keras", "pandas", "numpy", "scipy", "scikit-learn", "sklearn", "jquery", 
        "bootstrap", "tailwind"
    ],
    "Databases & Storage": [
        "postgresql", "postgres", "mysql", "mongodb", "redis", "sqlite", "oracle", "sql server", 
        "dynamodb", "cassandra", "neo4j", "elasticsearch", "firebase"
    ],
    "Cloud & DevOps": [
        "aws", "amazon web services", "azure", "gcp", "google cloud", "docker", "kubernetes", 
        "git", "github", "gitlab", "jenkins", "ci/cd", "terraform", "ansible", "linux", 
        "nginx", "serverless", "prometheus", "grafana", "helm"
    ],
    "Marketing & Growth": [
        "seo", "sem", "google analytics", "copywriting", "social media", "content strategy", 
        "email marketing", "lead generation", "crm", "ppc", "google ads", "facebook ads", 
        "branding", "growth hacking", "hubspot", "mailchimp"
    ],
    "Finance & Business": [
        "financial modeling", "financial analysis", "excel", "accounting", "budgeting", 
        "quickbooks", "auditing", "risk management", "cpa", "forecasting", "bookkeeping", 
        "billing", "tax compliance", "valuation"
    ],
    "Sales & Business Dev": [
        "salesforce", "cold calling", "b2b sales", "negotiation", "account management", 
        "crm", "deal closing", "lead prospecting", "client relations", "sales pipeline", 
        "inside sales", "presentation"
    ],
    "HR & Operations": [
        "recruiting", "talent acquisition", "onboarding", "employee relations", "payroll", 
        "ats", "applicant tracking", "conflict resolution", "hiring", "scheduling", 
        "logistics", "vendor management", "compliance", "training"
    ],
    "Methodologies & Management": [
        "agile", "scrum", "kanban", "project management", "product management", "six sigma", 
        "pmp", "scrum master", "sdlc", "rest api", "system design", "data analysis", 
        "operations management", "change management"
    ],
    "Soft Skills & Leadership": [
        "leadership", "communication", "collaboration", "problem solving", "teamwork", 
        "mentoring", "time management", "critical thinking", "adaptability", "empathy", 
        "public speaking", "multitasking"
    ]
}

# Pre-defined resume bullet point suggestions for missing skills (General-Purpose and Tech)
BULLET_SUGGESTIONS = {
    # Tech Languages & Frameworks
    "python": "Engineered scalable data processing scripts and APIs using Python, reducing processing times by 40%.",
    "javascript": "Developed interactive client-side web components and workflows using JavaScript (ES6+).",
    "typescript": "Refactored legacy JS codebase to TypeScript, eliminating 90% of runtime type mismatch bugs.",
    "sql": "Optimized complex SQL queries and database indexes, improving transaction speed by 25%.",
    "go": "Built high-throughput microservices using Go, supporting over 10k concurrent connections.",
    "react": "Architected modular frontend layouts using React and Redux, improving core web vitals by 30%.",
    "fastapi": "Spearheaded the development of fast, asynchronous REST APIs using FastAPI, cutting API latency by 45%.",
    "django": "Designed and deployed backend server architectures using Django and Django Rest Framework.",
    "node.js": "Engineered event-driven backend services using Node.js and Express to handle high-frequency user traffic.",
    "spring boot": "Developed enterprise-grade REST microservices using Java and Spring Boot framework.",
    
    # Cloud & DevOps
    "aws": "Architected secure cloud infrastructure on AWS utilizing EC2, S3, RDS, and VPC setups.",
    "docker": "Containerized multi-service applications using Docker, standardizing development and production setups.",
    "kubernetes": "Orchestrated container deployments using Kubernetes, ensuring 99.9% application uptime.",
    "ci/cd": "Designed automated CI/CD pipelines via GitHub Actions/Jenkins, reducing release cycle time by 50%.",
    "terraform": "Implemented Infrastructure as Code (IaC) using Terraform to automate cloud environment setups.",
    
    # Databases
    "postgresql": "Designed relational schemas and managed data migrations using PostgreSQL for high-load systems.",
    "mongodb": "Modeled document-based data structures and aggregation pipelines using MongoDB.",
    "redis": "Implemented distributed caching layers using Redis, decreasing database queries by 60%.",

    # Marketing & Growth
    "seo": "Spearheaded SEO optimization campaigns, increasing organic web traffic by 35% in 6 months.",
    "google analytics": "Analyzed user behavior metrics using Google Analytics to refine funnel conversion rates.",
    "copywriting": "Authored high-converting copywriting scripts and landing page assets, lifting click rates by 18%.",
    "lead generation": "Formulated outbound lead generation campaigns that sourced over 500 qualified leads.",
    "crm": "Managed and optimized CRM pipelines to ensure seamless sales handoffs and lead tracking.",

    # Finance & Business
    "financial modeling": "Built predictive financial models to forecast quarterly cash flow and revenue runs.",
    "excel": "Developed advanced Excel models with complex formulas, macros, and pivots to automate manual audits.",
    "accounting": "Oversee general accounting ledgers, ensuring strict compliance with local financial rules.",
    "budgeting": "Coordinated annual budgeting allocations across 4 departments, optimizing resource spends.",
    "quickbooks": "Administered accounts payable, receivable, and bank reconciliations using QuickBooks.",

    # Sales & Business Dev
    "b2b sales": "Managed B2B sales cycles from initial outreach to deal closing, securing $120k in annual deals.",
    "negotiation": "Negotiated contract terms with vendors and enterprise clients, saving 12% in procurement costs.",
    "salesforce": "Optimized salesforce workflows and pipeline tracking to improve team follow-up speeds.",
    "account management": "Managed 15 key enterprise accounts, maintaining a 98% client retention rate.",

    # HR & Operations
    "recruiting": "Managed full-cycle recruiting processes, sourcing and hiring over 20 professionals annually.",
    "talent acquisition": "Designed a talent acquisition strategy that cut average time-to-hire by 14 days.",
    "onboarding": "Overhauled the employee onboarding program, raising new-hire satisfaction scores to 94%.",
    "payroll": "Administered bi-weekly payroll runs and benefits administration for over 80 active staff.",
    "vendor management": "Coordinated vendor negotiations and performance reviews to ensure service quality."
}

# Category-specific fallback templates
GENERIC_TEMPLATES = {
    "Languages": "Utilized {skill} to develop clean, maintainable, and well-documented source code.",
    "Frameworks & Libraries": "Built modular features and integrated core libraries using {skill} to enhance application logic.",
    "Databases & Storage": "Designed optimized data schemas and executed queries efficiently using {skill}.",
    "Cloud & DevOps": "Automated deployments and managed infrastructure configuration using {skill}.",
    "Marketing & Growth": "Spearheaded user acquisition and content optimization strategies utilizing {skill}.",
    "Finance & Business": "Conducted quantitative analyses and managed budget allocations using {skill}.",
    "Sales & Business Dev": "Cultivated client relations and accelerated sales pipelines utilizing {skill}.",
    "HR & Operations": "Coordinated organizational workflows and managed onboarding/compliance using {skill}.",
    "Methodologies & Management": "Facilitated project timelines and optimized team coordination utilizing {skill}.",
    "Soft Skills & Leadership": "Demonstrated strong {skill} to guide cross-functional teams and achieve project goals."
}

# Weak passive verbs vs. strong active alternatives
WEAK_VERBS = {
    "helped": ["Collaborated on", "Facilitated", "Supported"],
    "responsible for": ["Spearheaded", "Managed", "Executed"],
    "did": ["Implemented", "Engineered", "Executed"],
    "worked on": ["Developed", "Designed", "Built"],
    "made": ["Created", "Formulated", "Authored"],
    "assisted": ["Collaborated with", "Contributed to", "Coordinated"]
}

def clean_text(text: str) -> str:
    # Lowercase and replace special punctuation characters with spaces, except plus/sharp signs for languages
    cleaned = text.lower()
    cleaned = re.sub(r'[^\w\s\+#\-\.]', ' ', cleaned)
    # Remove extra spaces
    cleaned = re.sub(r'\s+', ' ', cleaned).strip()
    return cleaned

def extract_skills(text: str) -> dict:
    cleaned = clean_text(text)
    extracted = {}
    all_extracted_flat = set()
    
    for category, skills in SKILL_TAXONOMY.items():
        extracted[category] = []
        for skill_pattern in skills:
            # We match skills using word boundaries, taking care of special chars like c++
            pattern = rf'\b{skill_pattern}\b'
            # If pattern contains special characters like ++ or .js, word boundary \b might fail
            if 'c\\+\\+' in skill_pattern:
                pattern = r'(?:^|[\s,])c\+\+(?:$|[\s,])'
            elif 'next\\.js' in skill_pattern:
                pattern = r'(?:^|[\s,])next\.js(?:$|[\s,])'
            elif 'node\\.js' in skill_pattern:
                pattern = r'(?:^|[\s,])node\.js(?:$|[\s,])'
                
            if re.search(pattern, cleaned):
                # Clean the name for output (e.g. remove backslashes)
                skill_name = skill_pattern.replace('\\', '')
                extracted[category].append(skill_name)
                all_extracted_flat.add(skill_name)
                
    return {
        "categorized": extracted,
        "flat": all_extracted_flat
    }

def compute_cosine_similarity(text1: str, text2: str) -> float:
    # TF-IDF-like Cosine Similarity using word occurrences
    # Tokenize
    words1 = re.findall(r'\b\w+\b', text1.lower())
    words2 = re.findall(r'\b\w+\b', text2.lower())
    
    counter1 = Counter(words1)
    counter2 = Counter(words2)
    
    all_words = set(counter1.keys()).union(set(counter2.keys()))
    
    dot_product = 0.0
    sum_sq1 = 0.0
    sum_sq2 = 0.0
    
    for word in all_words:
        v1 = counter1[word]
        v2 = counter2[word]
        dot_product += v1 * v2
        sum_sq1 += v1 ** 2
        sum_sq2 += v2 ** 2
        
    magnitude = math.sqrt(sum_sq1) * math.sqrt(sum_sq2)
    if not magnitude:
        return 0.0
        
    return dot_product / magnitude

def analyze_match(cv_text: str, jd_text: str) -> dict:
    # 1. Extract skills
    cv_skills = extract_skills(cv_text)
    jd_skills = extract_skills(jd_text)
    
    # 2. Group skills (Matched, Missing, Bonus)
    matched_skills = cv_skills["flat"].intersection(jd_skills["flat"])
    missing_skills = jd_skills["flat"].difference(cv_skills["flat"])
    bonus_skills = cv_skills["flat"].difference(jd_skills["flat"])
    
    # 3. Calculate metrics
    semantic_similarity = compute_cosine_similarity(cv_text, jd_text)
    
    # Overlap Ratio
    total_jd_skills = len(jd_skills["flat"])
    skill_overlap_ratio = len(matched_skills) / total_jd_skills if total_jd_skills > 0 else 1.0
    
    # Weighted Fit Score
    # We place 65% weight on hard skill requirements (overlap) and 35% on overall vocabulary alignment (semantic similarity)
    fit_score = 0.35 * semantic_similarity + 0.65 * skill_overlap_ratio
    
    # Normalize fit score to 0-100 range
    final_score = int(min(max(fit_score * 100, 0), 100))
    
    # Adjust score: if job requires skills and user matches absolutely 0, force score down
    if total_jd_skills > 0 and len(matched_skills) == 0:
        final_score = int(final_score * 0.3)
        
    # 4. Generate Category-based scores
    category_scores = {}
    for category in SKILL_TAXONOMY.keys():
        jd_cat_skills = set(jd_skills["categorized"][category])
        cv_cat_skills = set(cv_skills["categorized"][category])
        
        if len(jd_cat_skills) > 0:
            matched_cat = cv_cat_skills.intersection(jd_cat_skills)
            score = int((len(matched_cat) / len(jd_cat_skills)) * 100)
            category_scores[category] = {
                "score": score,
                "required": list(jd_cat_skills),
                "matched": list(matched_cat)
            }
        else:
            category_scores[category] = {
                "score": 100 if len(cv_cat_skills) > 0 else 0,
                "required": [],
                "matched": list(cv_cat_skills)
            }
            
    # Find category helper
    def get_skill_category(skill_name):
        for cat, skills in SKILL_TAXONOMY.items():
            if skill_name in skills or any(skill_name == s.replace('\\', '') for s in skills):
                return cat
        return None

    # 5. Generate Optimization Bullet Points
    recommendations = []
    for skill in sorted(missing_skills):
        bullet = BULLET_SUGGESTIONS.get(skill)
        if not bullet:
            cat = get_skill_category(skill)
            template = GENERIC_TEMPLATES.get(cat) if cat else None
            if not template:
                # Fallback to hashed selection to vary templates
                templates_list = [
                    "Leveraged {skill} to execute key project deliverables and streamline operations.",
                    "Utilized {skill} to solve complex challenges and improve overall team efficiency.",
                    "Applied expertise in {skill} to support cross-functional goals and optimize workflows."
                ]
                idx = sum(ord(c) for c in skill) % len(templates_list)
                template = templates_list[idx]
            bullet = template.format(skill=skill)
            
        recommendations.append({
            "skill": skill,
            "bullet": bullet
        })
        
    # 6. Analyze Action Verbs
    cv_lower = cv_text.lower()
    verb_gaps = []
    for weak_verb, strong_alternatives in WEAK_VERBS.items():
        # Match word boundary
        if re.search(rf'\b{weak_verb}\b', cv_lower):
            verb_gaps.append({
                "weak": weak_verb,
                "alternatives": strong_alternatives
            })
            
    return {
        "fit_score": final_score,
        "semantic_similarity_pct": int(semantic_similarity * 100),
        "skill_overlap_pct": int(skill_overlap_ratio * 100),
        "skills": {
            "matched": sorted(list(matched_skills)),
            "missing": sorted(list(missing_skills)),
            "bonus": sorted(list(bonus_skills))
        },
        "category_scores": category_scores,
        "recommendations": recommendations,  # Suggest all missing skills
        "verb_gaps": verb_gaps
    }
