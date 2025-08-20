// CRUD PACIENTE
// Array para armazenar os pacientes
let paciente_pacientes = [];
let paciente_atual = 0;
let paciente_editando = null;
let paciente_carouselOffset = 0;

// Inicializar com um paciente exemplo
document.addEventListener("DOMContentLoaded", function () {
  // paciente_pacientes.push({
  //   id: 1,
  //   nome: "Marvin McKinney",
  //   idade: 65,
  //   cidade: "Praia Grande - SP",
  //   foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  // });

  paciente_atualizarInterface();
});

function paciente_abrirModalPaciente() {
  paciente_editando = null;
  document.getElementById("paciente_modalTitulo").textContent = "Novo Paciente";
  document.getElementById("paciente_btnSalvar").textContent = "Salvar";
  document.getElementById("paciente_btnExcluir").style.display = "none";

  // Limpar formulário
  document.getElementById("paciente_nomeInput").value = "";
  document.getElementById("paciente_idadeInput").value = "";
  document.getElementById("paciente_cidadeInput").value = "";
  document.getElementById("paciente_previewFoto").src = "src/images/perfil.jpg";

  document.getElementById("paciente_modalPaciente").style.display = "block";
}

function paciente_editarPaciente(index) {
  paciente_editando = index;
  const paciente = paciente_pacientes[index];

  document.getElementById("paciente_modalTitulo").textContent = "Editar Paciente";
  document.getElementById("paciente_btnSalvar").textContent = "Salvar Alterações";
  document.getElementById("paciente_btnExcluir").style.display = "flex";

  // Preencher formulário
  document.getElementById("paciente_nomeInput").value = paciente.nome;
  document.getElementById("paciente_idadeInput").value = paciente.idade;
  document.getElementById("paciente_cidadeInput").value = paciente.cidade;
  document.getElementById("paciente_previewFoto").src = paciente.foto;

  document.getElementById("paciente_modalPaciente").style.display = "block";
}

function paciente_fecharModal() {
  document.getElementById("paciente_modalPaciente").style.display = "none";
  paciente_editando = null;
}

function paciente_previewImagem(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      document.getElementById("paciente_previewFoto").src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

function paciente_salvarPaciente(event) {
  event.preventDefault();

  const nome = document.getElementById("paciente_nomeInput").value.trim();
  const idade = parseInt(document.getElementById("paciente_idadeInput").value);
  const cidade = document.getElementById("paciente_cidadeInput").value.trim();
  const foto = document.getElementById("paciente_previewFoto").src;

  if (!nome || !idade || !cidade) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return;
  }

  if (idade <= 0 || idade > 150) {
    alert("Por favor, insira uma idade válida.");
    return;
  }

  const pacienteData = {
    nome: nome,
    idade: idade,
    cidade: cidade,
    foto: foto,
  };

  if (paciente_editando !== null) {
    // Editando paciente existente
    paciente_pacientes[paciente_editando] = {
      ...paciente_pacientes[paciente_editando],
      ...pacienteData,
    };
  } else {
    // Adicionando novo paciente
    pacienteData.id = Date.now();
    paciente_pacientes.push(pacienteData);
    paciente_atual = paciente_pacientes.length - 1; // Selecionar o novo paciente
  }

  paciente_atualizarInterface();
  paciente_fecharModal();
}

function paciente_excluirPaciente() {
  if (
    paciente_editando !== null &&
    confirm("Tem certeza que deseja excluir este paciente?")
  ) {
    paciente_pacientes.splice(paciente_editando, 1);

    // Ajustar paciente atual se necessário
    if (paciente_atual >= paciente_pacientes.length) {
      paciente_atual = Math.max(0, paciente_pacientes.length - 1);
    }

    // Ajustar offset do carousel se necessário
    if (paciente_carouselOffset > 0 && paciente_carouselOffset >= paciente_pacientes.length - 2) {
      paciente_carouselOffset = Math.max(0, paciente_pacientes.length - 3);
    }

    paciente_atualizarInterface();
    paciente_fecharModal();
  }
}

function paciente_selecionarPaciente(index) {
  paciente_atual = index;
  paciente_atualizarInterface();
}

function paciente_rolarPacientes(direcao) {
  const maxOffset = Math.max(0, paciente_pacientes.length - 3);
  paciente_carouselOffset = Math.max(0, Math.min(maxOffset, paciente_carouselOffset + direcao));
  paciente_atualizarMiniaturas();
  paciente_atualizarSetas();
}

function paciente_atualizarInterface() {
  const noPacientesMessage = document.getElementById("paciente_noPacientesMessage");
  const pacienteInfo = document.getElementById("paciente_pacienteInfo");
  const groupImg = document.getElementById("paciente_groupImg");

  if (paciente_pacientes.length === 0) {
    noPacientesMessage.style.display = "flex";
    pacienteInfo.style.display = "none";
    groupImg.style.display = "none";
  } else {
    noPacientesMessage.style.display = "none";
    pacienteInfo.style.display = "flex";
    groupImg.style.display = "flex";

    const paciente = paciente_pacientes[paciente_atual];
    document.getElementById("paciente_pacienteFoto").src = paciente.foto;
    document.getElementById("paciente_pacienteFoto").onclick = () =>
      paciente_editarPaciente(paciente_atual);
    document.getElementById("paciente_pacienteNome").textContent = paciente.nome;
    document.getElementById("paciente_pacienteIdade").textContent = `Idade: ${paciente.idade}`;
    document.getElementById("paciente_pacienteCidade").textContent = `Cidade: ${paciente.cidade}`;

    paciente_atualizarMiniaturas();
    paciente_atualizarSetas();
  }
}

function paciente_atualizarMiniaturas() {
  const listaPacientes = document.getElementById("paciente_listaPacientes");
  listaPacientes.innerHTML = "";

  const pacientesVisiveis = paciente_pacientes.slice(paciente_carouselOffset, paciente_carouselOffset + 3);

  pacientesVisiveis.forEach((paciente, index) => {
    const indexReal = paciente_carouselOffset + index;
    const miniatura = document.createElement("a");
    miniatura.href = "#";
    miniatura.onclick = (e) => {
      e.preventDefault();
      paciente_selecionarPaciente(indexReal);
    };

    if (indexReal === paciente_atual) {
      miniatura.classList.add("active");
    }

    const img = document.createElement("img");
    img.src = paciente.foto;
    img.alt = paciente.nome;

    miniatura.appendChild(img);
    listaPacientes.appendChild(miniatura);
  });
}

function paciente_atualizarSetas() {
  const setaEsquerda = document.getElementById("paciente_setaEsquerda");
  const setaDireita = document.getElementById("paciente_setaDireita");

  if (paciente_pacientes.length <= 3) {
    setaEsquerda.style.display = "none";
    setaDireita.style.display = "none";
  } else {
    setaEsquerda.style.display = "block";
    setaDireita.style.display = "block";

    if (paciente_carouselOffset === 0) {
      setaEsquerda.classList.add("disabled");
    } else {
      setaEsquerda.classList.remove("disabled");
    }

    if (paciente_carouselOffset >= paciente_pacientes.length - 3) {
      setaDireita.classList.add("disabled");
    } else {
      setaDireita.classList.remove("disabled");
    }
  }
}

// Fechar modal clicando fora dele
window.onclick = function (event) {
  const modal = document.getElementById("paciente_modalPaciente");
  if (event.target === modal) {
    paciente_fecharModal();
  }
};

// Fechar modal com ESC
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    paciente_fecharModal();
  }
});


const taskList = document.getElementById("taskList")
const noTasksMessage = document.getElementById("noTasksMessage")
const taskModal = document.getElementById("taskModal")
const addTaskBtn = document.getElementById("addTaskBtn")

const tasks = []

// Initialize system
document.addEventListener("DOMContentLoaded", () => {
  renderizarTarefas()

  // Set default start date to today
  document.getElementById("startDate").value = new Date().toISOString().split("T")[0]
})

addTaskBtn.onclick = abrirModal

function abrirModal() {
  taskModal.style.display = "flex"
  document.getElementById("prescriptionModalTitle").textContent = "Nova Prescrição"
  document.getElementById("saveBtn").textContent = "Salvar"

  // Clear all modal fields
  document.getElementById("taskName").value = ""
  document.getElementById("medicationName").value = ""
  document.getElementById("dosage").value = ""
  document.getElementById("frequency").value = "3x_dia"
  document.getElementById("customFrequency").value = ""
  document.getElementById("startDate").value = new Date().toISOString().split("T")[0]
  document.getElementById("endDate").value = ""
  document.getElementById("status").value = "ativo"
  document.getElementById("doctorName").value = ""
  document.getElementById("nurseResponsible").value = ""
  document.getElementById("observations").value = ""
  document.getElementById("taskDone").checked = false

  // Hide custom frequency field
  document.getElementById("customFrequencyGroup").style.display = "none"

  delete taskModal.dataset.editIndex
}

function toggleCustomFrequency() {
  const frequency = document.getElementById("frequency").value
  const customGroup = document.getElementById("customFrequencyGroup")

  if (frequency === "personalizada") {
    customGroup.style.display = "block"
  } else {
    customGroup.style.display = "none"
    document.getElementById("customFrequency").value = ""
  }
}

function salvarTarefa() {
  const patientName = document.getElementById("taskName").value.trim()
  const medicationName = document.getElementById("medicationName").value.trim()
  const dosage = document.getElementById("dosage").value.trim()
  const frequency = document.getElementById("frequency").value
  const customFrequency = document.getElementById("customFrequency").value.trim()
  const startDate = document.getElementById("startDate").value
  const endDate = document.getElementById("endDate").value
  const status = document.getElementById("status").value
  const doctorName = document.getElementById("doctorName").value.trim()
  const nurseResponsible = document.getElementById("nurseResponsible").value.trim()
  const observations = document.getElementById("observations").value.trim()
  const done = document.getElementById("taskDone").checked

  // Validation
  if (!patientName) {
    alert("Nome do paciente é obrigatório.")
    return
  }
  if (!medicationName) {
    alert("Nome do medicamento é obrigatório.")
    return
  }
  if (!dosage) {
    alert("Dosagem é obrigatória.")
    return
  }
  if (!startDate) {
    alert("Data de início é obrigatória.")
    return
  }
  if (!doctorName) {
    alert("Nome do médico responsável é obrigatório.")
    return
  }
  if (frequency === "personalizada" && !customFrequency) {
    alert("Frequência personalizada é obrigatória quando selecionada.")
    return
  }

  const editIndex = taskModal.dataset.editIndex

  const prescriptionData = {
    patientName,
    medicationName,
    dosage,
    frequency,
    customFrequency,
    startDate,
    endDate,
    status,
    doctorName,
    nurseResponsible,
    observations,
    done,
  }

  if (editIndex !== undefined) {
    tasks[editIndex] = {
      ...tasks[editIndex],
      ...prescriptionData,
    }
    delete taskModal.dataset.editIndex
  } else {
    const task = {
      id: Date.now(),
      ...prescriptionData,
      createdAt: new Date().toLocaleDateString("pt-BR"),
    }
    tasks.push(task)
  }

  renderizarTarefas()
  fecharModalTarefa()
}

function renderizarTarefas() {
  taskList.innerHTML = ""

  if (tasks.length === 0) {
    noTasksMessage.style.display = "flex"
    taskList.style.display = "none"
    return
  }

  noTasksMessage.style.display = "none"
  taskList.style.display = "block"

  tasks.forEach((task, index) => {
    const li = document.createElement("li")
    li.className = "prescription-card"

    const frequencyText = task.frequency === "personalizada" ? task.customFrequency : getFrequencyText(task.frequency)
    const statusClass = task.status.toLowerCase()
    const statusText = task.status.charAt(0).toUpperCase() + task.status.slice(1)

    li.innerHTML = `
            <div class="prescription-card-header">
                <div class="prescription-info">
                    <span class="tasksIcon ${task.done ? "done" : "notDone"}" onclick="alternarTarefa(${index})">
                        ${task.done ? '<span class="material-symbols-outlined" style="font-size: 14px;">check</span>' : ""}
                    </span>
                    <span class="prescription-title">${task.patientName} - ${task.medicationName}</span>
                    <span class="status-badge status-${statusClass}">${statusText}</span>
                </div>
                <div class="prescription-actions">
                    <span class="material-symbols-outlined edit-btn" onclick="editarTarefa(${index})" title="Editar prescrição">edit</span>
                    <span class="material-symbols-outlined delete-btn" onclick="excluirTarefa(${index})" title="Excluir prescrição">delete</span>
                </div>
            </div>
            <div class="prescription-details">
                <span><strong>Dosagem:</strong> ${task.dosage}</span>
                <span><strong>Frequência:</strong> ${frequencyText}</span>
                <span><strong>Início:</strong> ${new Date(task.startDate).toLocaleDateString("pt-BR")}</span>
                <span><strong>Médico:</strong> ${task.doctorName}</span>
            </div>
            ${task.observations ? `<div class="prescription-observations"><strong>Observações:</strong> ${task.observations}</div>` : ""}
        `

    taskList.appendChild(li)
  })
}

function getFrequencyText(frequency) {
  const frequencyMap = {
    "1x_dia": "1x ao dia",
    "2x_dia": "2x ao dia",
    "3x_dia": "3x ao dia",
    "4x_dia": "4x ao dia",
    "6x_dia": "6x ao dia",
    "8h": "A cada 8h",
    "12h": "A cada 12h",
    sos: "Se necessário",
  }
  return frequencyMap[frequency] || frequency
}

function alternarTarefa(index) {
  tasks[index].done = !tasks[index].done
  renderizarTarefas()
}

function excluirTarefa(index) {
  if (confirm("Tem certeza que deseja excluir esta prescrição?")) {
    tasks.splice(index, 1)
    renderizarTarefas()
  }
}

function editarTarefa(index) {
  const task = tasks[index]

  document.getElementById("prescriptionModalTitle").textContent = "Editar Prescrição"
  document.getElementById("saveBtn").textContent = "Atualizar"

  // Fill modal with prescription data
  document.getElementById("taskName").value = task.patientName
  document.getElementById("medicationName").value = task.medicationName
  document.getElementById("dosage").value = task.dosage
  document.getElementById("frequency").value = task.frequency
  document.getElementById("customFrequency").value = task.customFrequency || ""
  document.getElementById("startDate").value = task.startDate
  document.getElementById("endDate").value = task.endDate || ""
  document.getElementById("status").value = task.status
  document.getElementById("doctorName").value = task.doctorName
  document.getElementById("nurseResponsible").value = task.nurseResponsible || ""
  document.getElementById("observations").value = task.observations || ""
  document.getElementById("taskDone").checked = task.done

  // Show custom field if needed
  toggleCustomFrequency()

  // Store index for editing
  taskModal.dataset.editIndex = index

  // Open modal
  taskModal.style.display = "flex"
}

function fecharModalTarefa() {
  taskModal.style.display = "none"
}

// Event Listeners
document.getElementById("frequency").addEventListener("change", toggleCustomFrequency)

// Close modal when clicking outside
window.onclick = (event) => {
  if (event.target === taskModal) {
    fecharModalTarefa()
  }
}

// Close modal with ESC key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    fecharModalTarefa()
  }
})






// CRUD MEDICAMENTOS
document.addEventListener("DOMContentLoaded", () => {
  const addMedicamentBtn = document.getElementById("addMedicamentBtn")
  const clearMedicamentsBtn = document.getElementById("clearMedicamentsBtn")
  const medicamentModal = document.getElementById("medicamentModal")
  const medicamentNameInput = document.getElementById("medicamentName")
  const medicamentDosageInput = document.getElementById("medicamentDosage")
  const medicamentTimeInput = document.getElementById("medicamentTime")
  const medicamentList = document.getElementById("medicamentList")
  const noMedicamentsMessage = document.getElementById("noMedicamentsMessage")
  const saveButton = medicamentModal.querySelector(".btnSalvar")

  let medications = []
  let editingMedicamentId = null

  // Function to initialize medications from localStorage
  function initMedicaments() {
    const storedMedications = localStorage.getItem("medications")
    if (storedMedications) {
      medications = JSON.parse(storedMedications)
    }
    renderMedications()
  }

  // Function to render medications
  function renderMedications() {
    medicamentList.innerHTML = "" // Clear current list

    if (medications.length === 0) {
      noMedicamentsMessage.style.display = "flex"
      medicamentList.style.display = "none"
    } else {
      noMedicamentsMessage.style.display = "none"
      medicamentList.style.display = "block"
      medications.forEach((medicament) => {
        const listItem = document.createElement("li")
        listItem.setAttribute("data-id", medicament.id) // Store ID for easy access

        const [hour, minute] = medicament.time.split(":")
        const period = Number.parseInt(hour) >= 12 ? "PM" : "AM"

        listItem.innerHTML = `
                    <div class="medicamentsUserImg">
                        <img src="src/images/Logo-Photoroom.jpg" alt="Pill">
                    </div>
                    <div class="medicamentsUserInfo">
                        <h2>${medicament.name}</h2>
                        <span class="priority">${medicament.dosage}</span>
                    </div>
                    <div class="medicamentsUserCity">
                        <span>${medicament.time}</span><br>
                        <span>${period}</span>
                    </div>
                    <div class="medicament-actions">
                        <span class="material-symbols-outlined edit-btn" title="Editar" onclick="editMedicament('${medicament.id}')" style=" color: #ff6600ff;">edit</span>
                        <span class="material-symbols-outlined delete-btn" title="Deletar" onclick="deleteMedicament('${medicament.id}')">delete</span>
                    </div>
                `
        medicamentList.appendChild(listItem)
      })
    }
  }

  // Function to open the medication modal
  function openMedicamentModal(medicament = null) {
    console.log("Attempting to open medicament modal.")
    medicamentModal.classList.add("show")
    if (medicament) {
      medicamentModal.querySelector(".modal-header h2").textContent = "Editar Medicamento"
      medicamentNameInput.value = medicament.name
      medicamentDosageInput.value = medicament.dosage
      medicamentTimeInput.value = medicament.time
      editingMedicamentId = medicament.id
    } else {
      medicamentModal.querySelector(".modal-header h2").textContent = "Adicionar Medicamento"
      medicamentNameInput.value = ""
      medicamentDosageInput.value = ""
      medicamentTimeInput.value = ""
      editingMedicamentId = null
    }
  }

  // Function to close the medication modal (made globally accessible)
  window.closeMedicamentModal = () => {
    console.log("closeMedicamentModal function called.")
    medicamentModal.classList.remove("show")
    medicamentNameInput.value = ""
    medicamentDosageInput.value = ""
    medicamentTimeInput.value = ""
    editingMedicamentId = null
  }

  // Function to save (add/edit) a medication (already globally accessible)
  window.saveMedicament = () => {
    console.log("saveMedicament function called.")
    const name = medicamentNameInput.value.trim()
    const dosage = medicamentDosageInput.value.trim()
    const time = medicamentTimeInput.value

    console.log("Input values:", { name, dosage, time })

    if (!name || !dosage || !time) {
      alert("Por favor, preencha todos os campos do medicamento.")
      console.log("Validation failed: fields are empty.")
      return
    }

    if (editingMedicamentId) {
      console.log("Editing existing medicament with ID:", editingMedicamentId)
      medications = medications.map((med) => (med.id === editingMedicamentId ? { ...med, name, dosage, time } : med))
    } else {
      console.log("Adding new medicament.")
      const newMedicament = {
        id: Date.now().toString(),
        name,
        dosage,
        time,
      }
      medications.push(newMedicament)
    }

    console.log("Medications array after update:", medications)
    localStorage.setItem("medications", JSON.stringify(medications))
    console.log("Medications saved to localStorage.")
    renderMedications()
    window.closeMedicamentModal()
    console.log("Modal closed and list re-rendered.")
  }

  // Function to edit a medication (made globally accessible)
  window.editMedicament = (id) => {
    console.log("Attempting to edit medicament with ID:", id)
    const medicamentToEdit = medications.find((med) => med.id === id)
    if (medicamentToEdit) {
      openMedicamentModal(medicamentToEdit)
    } else {
      console.log("Medicament not found for editing with ID:", id)
    }
  }

  // Function to delete a medication (made globally accessible)
  window.deleteMedicament = (id) => {
    console.log("Attempting to delete medicament with ID:", id)
    // Removido o prompt de confirmação
    medications = medications.filter((medicament) => medicament.id !== id)
    localStorage.setItem("medications", JSON.stringify(medications))
    renderMedications()
    console.log("Medicament deleted and list re-rendered.")
  }

  // Function to clear all medications
  function clearAllMedicaments() {
    if (confirm("Tem certeza que deseja limpar TODOS os medicamentos? Esta ação não pode ser desfeita.")) {
      localStorage.removeItem("medications")
      medications = []
      renderMedications()
    }
  }

  // Event Listeners
  addMedicamentBtn.addEventListener("click", () => openMedicamentModal())

  // Event listener para fechar o modal clicando fora dele
  medicamentModal.addEventListener("click", (e) => {
    if (e.target === medicamentModal) {
      window.closeMedicamentModal()
    }
  })

  // Initialize on page load
  initMedicaments()
})
