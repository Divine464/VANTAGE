document.addEventListener('DOMContentLoaded', () => {
    // UI elements
    const cvInput = document.getElementById('cv-input');
    const jdInput = document.getElementById('jd-input');
    const matchBtn = document.getElementById('match-btn');
    
    const cvFileInput = document.getElementById('cv-file-input');
    const cvUploadTrigger = document.getElementById('cv-upload-trigger');
    const jdFileInput = document.getElementById('jd-file-input');
    const jdUploadTrigger = document.getElementById('jd-upload-trigger');
    
    const resultsIdle = document.getElementById('results-idle');
    const resultsLoading = document.getElementById('results-loading');
    const resultsActive = document.getElementById('results-active');
    const leftResultsActive = document.getElementById('left-results-active');
    
    const themeToggle = document.getElementById('theme-toggle');
    const exportBtn = document.getElementById('export-btn');
    let lastResultData = null;
    
    const clearBtn = document.getElementById('clear-btn');
    const cvCounter = document.getElementById('cv-counter');
    const jdCounter = document.getElementById('jd-counter');
    
    const matchPercentage = document.getElementById('match-percentage');
    const laserGaugeFill = document.getElementById('laser-gauge-fill');
    const matchVerdict = document.getElementById('match-verdict');
    
    const semanticVal = document.getElementById('semantic-val');
    const overlapVal = document.getElementById('overlap-val');
    
    const categoryScoresContainer = document.getElementById('category-scores-container');
    
    const matchedCount = document.getElementById('matched-count');
    const missingCount = document.getElementById('missing-count');
    const bonusCount = document.getElementById('bonus-count');
    
    const matchedPills = document.getElementById('matched-pills');
    const missingPills = document.getElementById('missing-pills');
    const bonusPills = document.getElementById('bonus-pills');
    
    const bulletRecommendations = document.getElementById('bullet-recommendations');
    const verbAnalysisCard = document.getElementById('verb-analysis-card');
    const verbGapsContainer = document.getElementById('verb-gaps-container');

    // Preset Buttons
    const presetReactHigh = document.getElementById('preset-react-high');
    const presetReactLow = document.getElementById('preset-react-low');
    const presetDsHigh = document.getElementById('preset-ds-high');
    const presetPrHigh = document.getElementById('preset-pr-high');
    const presetFinLow = document.getElementById('preset-fin-low');

    // Const for SVG circle circumference
    const GAUGE_CIRCUMFERENCE = 251.2;

    // Simulator Text Presets
    const PRESETS = {
        reactHigh: {
            cv: "Frontend Web Developer with 3+ years of professional experience. Proficient in JavaScript, TypeScript, React, HTML, CSS, and Tailwind CSS. Experienced in building responsive interfaces, integrating REST APIs, writing unit testing suites, and collaborating in Agile Scrum teams. Expert version control using Git and GitHub.",
            jd: "We are seeking a Frontend Developer to build clean, responsive web applications. Requirements:\n- Expert skills in React and TypeScript.\n- Deep understanding of modern JavaScript, HTML, and CSS layouts.\n- Experience integration with REST APIs.\n- Proficient with version control (Git).\n- Experience working in an Agile/Scrum team environment."
        },
        reactLow: {
            cv: "Frontend Web Developer with 3+ years of professional experience. Proficient in JavaScript, TypeScript, React, HTML, CSS, and Tailwind CSS. Experienced in building responsive interfaces, integrating REST APIs, writing unit testing suites, and collaborating in Agile Scrum teams. Expert version control using Git and GitHub.",
            jd: "We are looking for a Backend Engineer to design scalable cloud services. Requirements:\n- Strong knowledge of Python and FastAPI framework.\n- Experience with relational databases like PostgreSQL.\n- Containerization experience with Docker.\n- Deployment automation using AWS and Terraform.\n- Familiarity with Kubernetes is a major plus."
        },
        dsHigh: {
            cv: "Detail-oriented Data Scientist with 4+ years experience. Expert in Python, SQL, PostgreSQL, pandas, numpy, scikit-learn, and PyTorch. Helped develop machine learning models, deep learning networks, and natural language processing (NLP) architectures. Strong experience with Git, Docker, GCP, and data analysis pipelines.",
            jd: "Looking for a Machine Learning Engineer to join our core AI product team. Requirements:\n- Professional proficiency in Python and SQL database queries.\n- Hands-on experience developing ML models using scikit-learn.\n- Direct experience with deep learning libraries (PyTorch or TensorFlow).\n- Knowledge of Docker containers and cloud infrastructure is highly desirable."
        },
        prHigh: {
            cv: "Thomas Blumenthal\nPublic Relations Specialist\n\nSUMMARY\nResults-driven Penn graduate in Journalism and Social Communication seeking to leverage two years of internship and freelancing PR experience with Newton Software Communications Team. Experienced in producing engaging online content and press releases. Skilled at writing all types of Public Relations texts: press releases, blog posts, bulletins, and outreach emailing campaigns. Proficient at managing social media relations across Facebook, Twitter, and LinkedIn. Competent with InDesign and WordPress.",
            jd: "POSITION: Digital PR & Communications Coordinator\n\nOBJECTIVES:\nWe are looking for a Digital PR Specialist to lead our brand outreach, manage social media relations, and draft compelling press releases.\n\nREQUIREMENTS:\n- Proven experience drafting professional press releases and outreach email campaigns.\n- High proficiency managing social media presence across Twitter, LinkedIn, and Facebook.\n- Strong writing and copywriting skills.\n- Experience with content systems like WordPress and graphic design tools like InDesign."
        },
        finLow: {
            cv: "Jordan Banks\nBookkeeper & Accountant\n\nSKILLS & EXPERTISE:\n- Bookkeeping, accounts payable, accounts receivable, billing.\n- Extensive experience with QuickBooks and ledger entry.\n- Administering local retail sales tax compliance and records.\n- Moderate experience using Microsoft Excel for data lists.",
            jd: "POSITION: Senior Financial Analyst\n\nOBJECTIVE:\nWe are seeking a Senior Analyst to construct predictive forecasting models and perform valuation audits for portfolio investments.\n\nREQUIREMENTS:\n- Extensive hands-on experience in financial modeling and asset valuation.\n- Proven expertise conducting financial analysis, budgeting, and risk modeling.\n- Advanced Excel macros and quantitative budgeting."
        }
    };

    // Load preset click handlers
    presetReactHigh.addEventListener('click', () => loadPreset('reactHigh'));
    presetReactLow.addEventListener('click', () => loadPreset('reactLow'));
    presetDsHigh.addEventListener('click', () => loadPreset('dsHigh'));
    presetPrHigh.addEventListener('click', () => loadPreset('prHigh'));
    presetFinLow.addEventListener('click', () => loadPreset('finLow'));

    function loadPreset(key) {
        cvInput.value = PRESETS[key].cv;
        jdInput.value = PRESETS[key].jd;
        updateCounters(cvInput, cvCounter);
        updateCounters(jdInput, jdCounter);
        runMatchingAnalysis();
    }

    // Match Button click
    matchBtn.addEventListener('click', () => {
        if (!cvInput.value.trim() || !jdInput.value.trim()) {
            alert('Please paste both your Resume and the Job Description first.');
            return;
        }
        runMatchingAnalysis();
    });

    // Clear Button click
    clearBtn.addEventListener('click', () => {
        cvInput.value = '';
        jdInput.value = '';
        updateCounters(cvInput, cvCounter);
        updateCounters(jdInput, jdCounter);
        resultsActive.classList.add('hidden');
        leftResultsActive.classList.add('hidden');
        resultsIdle.classList.remove('hidden');
    });

    // Input Counters Logic
    cvInput.addEventListener('input', () => updateCounters(cvInput, cvCounter));
    jdInput.addEventListener('input', () => updateCounters(jdInput, jdCounter));

    function updateCounters(input, counterEl) {
        const text = input.value.trim();
        const chars = text.length;
        const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
        counterEl.textContent = `${words} words // ${chars} chars`;
    }

    // Drag and Drop Logic
    const cvCard = cvInput.closest('.terminal-card');
    const jdCard = jdInput.closest('.terminal-card');

    setupDragAndDrop(cvCard, (file) => handleFileUpload(file, cvInput, cvCounter));
    setupDragAndDrop(jdCard, (file) => handleFileUpload(file, jdInput, jdCounter));

    function setupDragAndDrop(card, onFileDrop) {
        ['dragenter', 'dragover'].forEach(eventName => {
            card.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                card.classList.add('drag-over');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            card.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                card.classList.remove('drag-over');
            }, false);
        });

        card.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const file = dt.files[0];
            if (file && (file.name.endsWith('.pdf') || file.name.endsWith('.txt'))) {
                onFileDrop(file);
            } else {
                alert("Unsupported format. Please drop PDF or TXT files only.");
            }
        }, false);
    }

    // File Upload Handlers
    cvUploadTrigger.addEventListener('click', () => cvFileInput.click());
    jdUploadTrigger.addEventListener('click', () => jdFileInput.click());

    // Theme Toggle Handler
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('slate-theme');
        const isSlate = document.body.classList.contains('slate-theme');
        themeToggle.querySelector('span').textContent = isSlate ? '[ THEME: SLATE ]' : '[ THEME: CYBER ]';
    });

    // Export Report Handler
    exportBtn.addEventListener('click', () => {
        if (!lastResultData) return;
        
        const fitScore = lastResultData.fit_score;
        const verdict = matchVerdict.textContent;
        const semantic = semanticVal.textContent;
        const overlap = overlapVal.textContent;
        
        let md = `# VANTAGE DIAGNOSTIC REPORT\n\n`;
        md += `## FIT SCORE DIAGNOSTIC: ${fitScore}% [${verdict}]\n`;
        md += `- Semantic Vocabulary Alignment: ${semantic}\n`;
        md += `- Mandatory Skill Overlap Rate: ${overlap}\n\n`;
        
        md += `## SKILL CLASSIFICATION MATRIX\n\n`;
        md += `### [✓] MATCHED SKILLS (${lastResultData.skills.matched.length})\n`;
        md += lastResultData.skills.matched.length > 0 
            ? lastResultData.skills.matched.map(s => `- ${s}`).join('\n') + '\n' 
            : `- None\n`;
        md += `\n`;
        
        md += `### [!] DETECTED GAPS (${lastResultData.skills.missing.length})\n`;
        md += lastResultData.skills.missing.length > 0 
            ? lastResultData.skills.missing.map(s => `- ${s}`).join('\n') + '\n' 
            : `- None (Perfect Match!)\n`;
        md += `\n`;
        
        md += `### [+] BONUS ASSETS (${lastResultData.skills.bonus.length})\n`;
        md += lastResultData.skills.bonus.length > 0 
            ? lastResultData.skills.bonus.map(s => `- ${s}`).join('\n') + '\n' 
            : `- None\n`;
        md += `\n`;
        
        md += `## RESUME EXPERIMENTAL BULLET POINTS\n`;
        md += `Use these custom-tailored bullets in your experience blocks to bridge the detected gaps:\n\n`;
        if (lastResultData.recommendations && lastResultData.recommendations.length > 0) {
            lastResultData.recommendations.forEach(rec => {
                md += `* **For ${rec.skill.toUpperCase()}**:\n  "${rec.bullet}"\n\n`;
            });
        } else {
            md += `* No recommendations needed (Resume is fully optimized for the skill requirements).\n\n`;
        }
        
        if (lastResultData.verb_gaps && lastResultData.verb_gaps.length > 0) {
            md += `## ACTION VERB DYNAMICS OPTIMIZATION\n`;
            md += `Substitute weak passive verbs in your resume with these strong alternatives:\n\n`;
            lastResultData.verb_gaps.forEach(gap => {
                md += `- Weak verb "**${gap.weak}**" ➔ Strong alternatives: **${gap.alternatives.join(', ')}**\n`;
            });
        }
        
        // Trigger file download
        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `vantage_report_${new Date().toISOString().slice(0,10)}.md`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    cvFileInput.addEventListener('change', (e) => handleFileUpload(e.target.files[0], cvInput, cvCounter));
    jdFileInput.addEventListener('change', (e) => handleFileUpload(e.target.files[0], jdInput, jdCounter));

    async function handleFileUpload(file, targetInput, counterEl) {
        if (!file) return;
        
        targetInput.value = `// Reading document content from '${file.name}'...\n// Please wait...`;
        if (counterEl) counterEl.textContent = "0 words // 0 chars";
        targetInput.disabled = true;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/parse-document', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to parse file.');
            }

            const data = await response.json();
            targetInput.value = data.text;
            if (counterEl) updateCounters(targetInput, counterEl);
        } catch (error) {
            console.error('File Upload Error:', error);
            alert(`Error reading file: ${error.message}`);
            targetInput.value = '';
            if (counterEl) updateCounters(targetInput, counterEl);
        } finally {
            targetInput.disabled = false;
            // Clear inputs so the same file can be re-uploaded if needed
            cvFileInput.value = '';
            jdFileInput.value = '';
        }
    }

    async function runMatchingAnalysis() {
        // Show loading state
        resultsIdle.classList.add('hidden');
        resultsActive.classList.add('hidden');
        leftResultsActive.classList.add('hidden');
        resultsLoading.classList.remove('hidden');

        try {
            const response = await fetch('/api/match', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    cv_text: cvInput.value,
                    jd_text: jdInput.value
                })
            });

            if (!response.ok) {
                throw new Error('Failed to compute skill gap analysis.');
            }

            const data = await response.json();
            renderResults(data);
        } catch (error) {
            console.error('Error:', error);
            alert('Error running matching analysis: ' + error.toString());
            resultsLoading.classList.add('hidden');
            leftResultsActive.classList.add('hidden');
            resultsIdle.classList.remove('hidden');
        }
    }

    // Escape HTML helper
    function escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Render results
    function renderResults(data) {
        lastResultData = data; // Cache data for report exporting
        resultsLoading.classList.add('hidden');
        resultsActive.classList.remove('hidden');
        leftResultsActive.classList.remove('hidden');

        const fitScore = data.fit_score;
        
        // 1. Update Gauge Meter
        matchPercentage.textContent = `${fitScore}%`;
        laserGaugeFill.style.width = `${fitScore}%`;

        // Set Gauge colors based on score
        let verdictText = '';
        let verdictColor = '';
        let laserBackground = '';
        let laserShadow = '';
        
        if (fitScore >= 75) {
            verdictText = 'STRONG MATCH';
            verdictColor = 'var(--neon-green)';
            laserBackground = 'linear-gradient(90deg, rgba(0, 255, 136, 0.2), var(--neon-green))';
            laserShadow = '0 0 10px var(--neon-green-glow), 0 0 5px var(--neon-green)';
        } else if (fitScore >= 40) {
            verdictText = 'PARTIAL GAP';
            verdictColor = 'var(--neon-amber)';
            laserBackground = 'linear-gradient(90deg, rgba(255, 145, 0, 0.2), var(--neon-amber))';
            laserShadow = '0 0 10px var(--neon-amber-glow), 0 0 5px var(--neon-amber)';
        } else {
            verdictText = 'CRITICAL GAP';
            verdictColor = 'var(--neon-purple)';
            laserBackground = 'linear-gradient(90deg, rgba(157, 78, 221, 0.2), var(--neon-purple))';
            laserShadow = '0 0 10px var(--neon-purple-glow), 0 0 5px var(--neon-purple)';
        }

        laserGaugeFill.style.background = laserBackground;
        laserGaugeFill.style.boxShadow = laserShadow;
        matchVerdict.textContent = verdictText;
        matchVerdict.style.color = verdictColor;

        // 2. Set sub-metrics
        semanticVal.textContent = `${data.semantic_similarity_pct}%`;
        overlapVal.textContent = `${data.skill_overlap_pct}%`;

        // 3. Render Domain Breakdown Progress Bars
        categoryScoresContainer.innerHTML = '';
        Object.entries(data.category_scores).forEach(([catName, details]) => {
            const catScore = details.score;
            let barColor = 'blue';
            let labelColorClass = '';
            
            if (catScore >= 75) {
                barColor = 'green';
                labelColorClass = 'high';
            } else if (catScore >= 40) {
                barColor = 'yellow';
                labelColorClass = 'medium';
            } else if (catScore > 0) {
                barColor = 'red';
                labelColorClass = 'low';
            }

            const row = document.createElement('div');
            row.className = 'cat-score-row';
            row.innerHTML = `
                <div class="cat-info">
                    <span class="cat-name">${escapeHTML(catName)}</span>
                    <span class="cat-score-val ${labelColorClass}">${catScore}%</span>
                </div>
                <div class="progress-bg">
                    <div class="progress-fill ${barColor}" style="width: 0%"></div>
                </div>
            `;
            categoryScoresContainer.appendChild(row);
            
            // Animate progress bar fill
            setTimeout(() => {
                row.querySelector('.progress-fill').style.width = `${catScore}%`;
            }, 100);
        });

        // 4. Render Skills Lists (Pills)
        matchedCount.textContent = data.skills.matched.length;
        missingCount.textContent = data.skills.missing.length;
        bonusCount.textContent = data.skills.bonus.length;

        // Matched
        matchedPills.innerHTML = '';
        if (data.skills.matched.length > 0) {
            data.skills.matched.forEach(skill => {
                const pill = document.createElement('span');
                pill.className = 'skill-pill green';
                pill.textContent = skill;
                matchedPills.appendChild(pill);
            });
        } else {
            matchedPills.innerHTML = '<span style="color: var(--text-muted); font-size: 0.75rem; font-style: italic;">No matching skills found.</span>';
        }

        // Missing
        missingPills.innerHTML = '';
        if (data.skills.missing.length > 0) {
            data.skills.missing.forEach(skill => {
                const pill = document.createElement('span');
                pill.className = 'skill-pill red';
                pill.textContent = skill;
                
                // Add click event to scroll and highlight recommendations for this specific missing skill
                pill.addEventListener('click', () => {
                    const recCard = document.getElementById(`rec-skill-${skill.replace(/\./g, '_')}`);
                    if (recCard) {
                        recCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        // Add highlight flash with neon blue border and soft glow shadow
                        recCard.style.borderColor = 'var(--neon-blue)';
                        recCard.style.boxShadow = '0 0 15px rgba(0, 176, 255, 0.25)';
                        setTimeout(() => {
                            // Revert back to CSS-defined styles
                            recCard.style.borderColor = '';
                            recCard.style.boxShadow = '';
                        }, 1500);
                    }
                });

                missingPills.appendChild(pill);
            });
        } else {
            missingPills.innerHTML = '<span style="color: var(--text-muted); font-size: 0.75rem; font-style: italic;">Perfect match! No missing skills.</span>';
        }

        // Bonus
        bonusPills.innerHTML = '';
        if (data.skills.bonus.length > 0) {
            data.skills.bonus.forEach(skill => {
                const pill = document.createElement('span');
                pill.className = 'skill-pill blue';
                pill.textContent = skill;
                bonusPills.appendChild(pill);
            });
        } else {
            bonusPills.innerHTML = '<span style="color: var(--text-muted); font-size: 0.75rem; font-style: italic;">No extra skills detected.</span>';
        }

        // 5. Render Tailored Resume Bullets
        bulletRecommendations.innerHTML = '';
        if (data.recommendations && data.recommendations.length > 0) {
            data.recommendations.forEach(rec => {
                const card = document.createElement('div');
                card.className = 'bullet-card';
                card.id = `rec-skill-${rec.skill.replace(/\./g, '_')}`;
                
                card.innerHTML = `
                    <div class="bullet-content-info">
                        <span class="skill-tag">Action point for: ${escapeHTML(rec.skill.toUpperCase())}</span>
                        <p class="bullet-text">"${escapeHTML(rec.bullet)}"</p>
                    </div>
                    <button class="copy-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                        <span>Copy</span>
                    </button>
                `;
                
                // Copy-to-clipboard handler
                const btn = card.querySelector('.copy-btn');
                btn.addEventListener('click', () => {
                    navigator.clipboard.writeText(rec.bullet).then(() => {
                        btn.classList.add('copied');
                        btn.querySelector('span').textContent = 'Copied!';
                        setTimeout(() => {
                            btn.classList.remove('copied');
                            btn.querySelector('span').textContent = 'Copy';
                        }, 2000);
                    });
                });

                bulletRecommendations.appendChild(card);
            });
        } else {
            bulletRecommendations.innerHTML = '<p style="color: var(--text-muted); font-size: 0.82rem; font-style: italic;">Your CV is fully optimized for this role. No missing skills suggestions required.</p>';
        }

        // 6. Action Verbs
        if (data.verb_gaps && data.verb_gaps.length > 0) {
            verbAnalysisCard.classList.remove('hidden');
            verbGapsContainer.innerHTML = '';
            
            data.verb_gaps.forEach(gap => {
                const row = document.createElement('div');
                row.className = 'verb-row';
                row.innerHTML = `
                    <div class="weak-part">
                        <span class="v-label">Weak Verb</span>
                        <span class="weak-val">${escapeHTML(gap.weak)}</span>
                    </div>
                    <div class="arrow-part">➔</div>
                    <div class="strong-part">
                        <span class="v-label">Strong Alternatives</span>
                        <span class="strong-vals">${escapeHTML(gap.alternatives.join(', '))}</span>
                    </div>
                `;
                verbGapsContainer.appendChild(row);
            });
        } else {
            verbAnalysisCard.classList.add('hidden');
        }
    }
});
