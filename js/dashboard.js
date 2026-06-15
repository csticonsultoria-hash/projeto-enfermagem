// Verificar autenticação
const userId = localStorage.getItem('user_id');
if (!userId) {
    window.location.href = 'index.html';
}

document.getElementById('user-name').textContent = localStorage.getItem('user_name');

// Carregar dados iniciais
loadMedicalRecord();
loadTodayActivities();
loadMedications();
loadStatistics();

// ========== FICHA MÉDICA ==========
async function loadMedicalRecord() {
    try {
        const response = await fetch(`backend/get_patient_data.php?user_id=${userId}`);
        const data = await response.json();
        
        const medicalInfo = document.getElementById('medical-info');
        if (data.success && data.data) {
            medicalInfo.innerHTML = `
                <div class="medical-info-grid">
                    <p><strong>Altura:</strong> ${data.data.altura || 'Não informado'} cm</p>
                    <p><strong>Peso:</strong> ${data.data.peso || 'Não informado'} kg</p>
                    <p><strong>Tipo Sanguíneo:</strong> ${data.data.tipo_sanguineo || 'Não informado'}</p>
                    <p><strong>Alergias:</strong> ${data.data.alergias || 'Nenhuma'}</p>
                    <p><strong>Doenças Crônicas:</strong> ${data.data.doencas_cronicas || 'Nenhuma'}</p>
                </div>
            `;
        } else {
            medicalInfo.innerHTML = '<p>Nenhuma ficha médica cadastrada ainda.</p>';
        }
    } catch (error) {
        console.error('Erro ao carregar ficha médica:', error);
    }
}

function openMedicalModal() {
    document.getElementById('medical-modal').style.display = 'block';
    // Carregar dados existentes no formulário
    loadMedicalDataToForm();
}

function closeMedicalModal() {
    document.getElementById('medical-modal').style.display = 'none';
}

async function loadMedicalDataToForm() {
    try {
        const response = await fetch(`backend/get_patient_data.php?user_id=${userId}`);
        const data = await response.json();
        
        if (data.success && data.data) {
            document.getElementById('altura').value = data.data.altura || '';
            document.getElementById('peso').value = data.data.peso || '';
            document.getElementById('tipo_sanguineo').value = data.data.tipo_sanguineo || '';
            document.getElementById('alergias').value = data.data.alergias || '';
            document.getElementById('doencas').value = data.data.doencas_cronicas || '';
        }
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
    }
}

document.getElementById('medical-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const medicalData = {
        user_id: userId,
        altura: document.getElementById('altura').value,
        peso: document.getElementById('peso').value,
        tipo_sanguineo: document.getElementById('tipo_sanguineo').value,
        alergias: document.getElementById('alergias').value,
        doencas_cronicas: document.getElementById('doencas').value
    };
    
    try {
        const response = await fetch('backend/save_medical_record.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(medicalData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Ficha médica salva com sucesso!');
            closeMedicalModal();
            loadMedicalRecord();
        } else {
            alert('Erro ao salvar ficha médica');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao salvar ficha médica');
    }
});

// ========== ATIVIDADES ==========
async function loadTodayActivities() {
    try {
        const response = await fetch(`backend/get_activities.php?user_id=${userId}`);
        const data = await response.json();
        
        const activitiesList = document.getElementById('activities-list');
        
        if (data.success && data.activities.length > 0) {
            activitiesList.innerHTML = data.activities.map(activity => `
                <div class="activity-item">
                    <strong>${activity.atividade}</strong>
                    <div>Duração: ${activity.duracao} minutos | Calorias: ${activity.calorias || 'N/A'}</div>
                    <div class="activity-date">${new Date(activity.data).toLocaleDateString('pt-BR')}</div>
                    ${activity.observacoes ? `<small>${activity.observacoes}</small>` : ''}
                </div>
            `).join('');
        } else {
            activitiesList.innerHTML = '<p>Nenhuma atividade registrada hoje.</p>';
        }
    } catch (error) {
        console.error('Erro ao carregar atividades:', error);
    }
}

function openActivityModal() {
    document.getElementById('activity-modal').style.display = 'block';
}

function closeActivityModal() {
    document.getElementById('activity-modal').style.display = 'none';
}

document.getElementById('activity-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const activityData = {
        user_id: userId,
        atividade: document.getElementById('atividade').value,
        duracao: document.getElementById('duracao').value,
        calorias: document.getElementById('calorias').value,
        observacoes: document.getElementById('obs_atividade').value
    };
    
    try {
        const response = await fetch('backend/save_activity.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(activityData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Atividade registrada com sucesso!');
            closeActivityModal();
            loadTodayActivities();
            loadStatistics();
            document.getElementById('activity-form').reset();
        } else {
            alert('Erro ao registrar atividade');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao registrar atividade');
    }
});

// ========== MEDICAMENTOS ==========
async function loadMedications() {
    try {
        const response = await fetch(`backend/get_medications.php?user_id=${userId}`);
        const data = await response.json();
        
        const medicationsList = document.getElementById('medications-list');
        
        if (data.success && data.medications.length > 0) {
            medicationsList.innerHTML = data.medications.map(med => `
                <div class="medication-item">
                    <strong>${med.nome_medicamento}</strong>
                    <div>${med.dosagem || 'Dosagem não informada'}</div>
                    <div>Horário: ${med.horario}</div>
                    <span class="medication-status status-${med.status}">${med.status}</span>
                    <div class="medication-time">Início: ${new Date(med.data_inicio).toLocaleDateString('pt-BR')}</div>
                    ${med.data_fim ? `<div class="medication-time">Fim: ${new Date(med.data_fim).toLocaleDateString('pt-BR')}</div>` : ''}
                </div>
            `).join('');
        } else {
            medicationsList.innerHTML = '<p>Nenhum medicamento cadastrado.</p>';
        }
    } catch (error) {
        console.error('Erro ao carregar medicamentos:', error);
    }
}

function openMedicationModal() {
    document.getElementById('medication-modal').style.display = 'block';
    // Setar data início como hoje
    document.getElementById('data_inicio').value = new Date().toISOString().split('T')[0];
}

function closeMedicationModal() {
    document.getElementById('medication-modal').style.display = 'none';
}

document.getElementById('medication-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const medicationData = {
        user_id: userId,
        nome_medicamento: document.getElementById('nome_medicamento').value,
        dosagem: document.getElementById('dosagem').value,
        horario: document.getElementById('horario').value,
        data_inicio: document.getElementById('data_inicio').value,
        data_fim: document.getElementById('data_fim').value || null
    };
    
    try {
        const response = await fetch('backend/save_medication.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(medicationData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Medicamento adicionado com sucesso!');
            closeMedicationModal();
            loadMedications();
            document.getElementById('medication-form').reset();
        } else {
            alert('Erro ao adicionar medicamento');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao adicionar medicamento');
    }
});

// ========== ESTATÍSTICAS ==========
async function loadStatistics() {
    try {
        const response = await fetch(`backend/get_statistics.php?user_id=${userId}`);
        const data = await response.json();
        
        const statsDiv = document.getElementById('stats');
        
        if (data.success) {
            statsDiv.innerHTML = `
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-number">${data.stats.total_activities || 0}</div>
                        <div class="stat-label">Atividades (7 dias)</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${data.stats.total_calories || 0}</div>
                        <div class="stat-label">Calorias totais</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${data.stats.total_medications || 0}</div>
                        <div class="stat-label">Medicamentos ativos</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-number">${data.stats.avg_duration || 0}</div>
                        <div class="stat-label">Média (min/atividade)</div>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Erro ao carregar estatísticas:', error);
    }
}

// ========== UTILITÁRIOS ==========
function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

// Fechar modais ao clicar fora
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}