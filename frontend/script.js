document.addEventListener('DOMContentLoaded', () => {
    const chatPrompt = document.getElementById('chat-prompt');
    const submitBtn = document.getElementById('submit-btn');
    const checkboxes = document.querySelectorAll('.form-check-input');
    
    // Model panels mapping
    const panels = {
        llama: {
            container: document.getElementById('panel-llama'),
            spinner: document.getElementById('spinner-llama'),
            content: document.getElementById('content-llama'),
            error: document.getElementById('error-llama')
        },
        gemma: {
            container: document.getElementById('panel-gemma'),
            spinner: document.getElementById('spinner-gemma'),
            content: document.getElementById('content-gemma'),
            error: document.getElementById('error-gemma')
        },
        groq: {
            container: document.getElementById('panel-groq'),
            spinner: document.getElementById('spinner-groq'),
            content: document.getElementById('content-groq'),
            error: document.getElementById('error-groq')
        }
    };

    const getSelectedModels = () => {
        const models = [];
        if (document.getElementById('check-llama').checked) models.push('llama');
        if (document.getElementById('check-gemma').checked) models.push('gemma');
        if (document.getElementById('check-groq').checked) models.push('groq');
        return models;
    };

    // Toggle visibility without resetting model data
    const updatePanelVisibility = () => {
        const activeModels = getSelectedModels();
        Object.keys(panels).forEach(key => {
            const panel = panels[key];
            panel.container.style.display = activeModels.includes(key) ? 'block' : 'none';
        });
    };

    const setFormEnabled = (enabled) => {
        chatPrompt.disabled = !enabled;
        submitBtn.disabled = !enabled;
        checkboxes.forEach(cb => cb.disabled = !enabled);
        submitBtn.textContent = enabled ? 'Execute Comparison' : 'Requesting...';
    };

    const resetStates = (activeModels) => {
        Object.keys(panels).forEach(key => {
            const panel = panels[key];
            if (activeModels.includes(key)) {
                panel.container.style.display = 'block';
                panel.spinner.style.display = 'block'; // Show spinner on submission
                panel.content.textContent = '';
                panel.error.textContent = '';
            } else {
                panel.container.style.display = 'none';
            }
        });
    };

    const callAggregator = async (prompt, models) => {
        try {
            const response = await fetch('http://localhost:8000/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    prompt: prompt,
                    models: models
                })
            });

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || 'Service Unavailable');
            }

            const data = await response.json();
            
            // Map results back to UI
            Object.keys(data.responses).forEach(modelKey => {
                const panel = panels[modelKey];
                if (panel) {
                    panel.spinner.style.display = 'none';
                    panel.content.textContent = data.responses[modelKey];
                    if (data.errors[modelKey]) {
                        panel.error.textContent = `🚨 ${data.errors[modelKey]}`;
                    }
                }
            });

        } catch (error) {
            console.error('Aggregator request failed:', error);
            models.forEach(modelKey => {
                const panel = panels[modelKey];
                if (panel) {
                    panel.spinner.style.display = 'none';
                    panel.error.textContent = `🚨 General Error: ${error.message}`;
                }
            });
        } finally {
            setFormEnabled(true);
        }
    };

    submitBtn.addEventListener('click', () => {
        const promptValue = chatPrompt.value.trim();
        const models = getSelectedModels();

        if (!promptValue) {
            alert('Please enter a prompt.');
            return;
        }

        if (models.length === 0) {
            alert('Please select at least one AI model.');
            return;
        }

        setFormEnabled(false);
        resetStates(models); 
        callAggregator(promptValue, models);
    });

    // Reactive UI: Update panels immediately on checkbox change
    checkboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            updatePanelVisibility();
        });
    });

    // Initial panel setup
    updatePanelVisibility();
});



