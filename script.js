function mostrarTab(id){
  document.querySelectorAll(".tab-content").forEach(t=>t.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));

  document.getElementById(id).classList.add("active");
  event.target.classList.add("active");
}

let firmaSupervisor = new SignaturePad(document.getElementById("firmaSupervisor"));
let firmaInspector = new SignaturePad(document.getElementById("firmaInspector"));
let firmaTecnico = new SignaturePad(document.getElementById("firmaTecnico"));
let firmaResponsable = new SignaturePad(document.getElementById("firmaResponsable"));


function getConsecutivo(){
  let n = localStorage.getItem("consecutivo") || 1;
  localStorage.setItem("consecutivo", parseInt(n)+1);
  return "FRM-" + String(n).padStart(5,"0");
}

const logo = new Image();
logo.src = "assets/logo.png";
function generarSupervisor(){
 const { jsPDF } = window.jspdf;
 const doc = new jsPDF();
  const consecutivo = getConsecutivo();
  const fecha = new Date().toLocaleDateString();
  doc.addImage(logo, "PNG", 15, 10, 30, 15);
  doc.text("FORMATO DE SUPERVISIÓN", 105, 20, {align:"center"});
  doc.text("Consecutivo: " + consecutivo, 160, 10);
  doc.text("Fecha: " + fecha, 160, 20);
  doc.text("Supervisor: " + supervisor.value, 15, 40);
  doc.text("Observaciones: " + observaciones.value, 15, 60);    
 const firma = firmaSupervisor.toDataURL();
 doc.addImage(firma, "PNG", 15, 200, 60, 30);
  doc.text(nombreSupervisor.value, 15, 235);
  doc.text(cargoSupervisor.value, 15, 242);
  doc.save(consecutivo + ".pdf");
} 
function generarGTEC060(){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const consecutivo = getConsecutivo();
  const fecha = new Date().toLocaleDateString();
  doc.addImage(logo, "PNG", 15, 10, 30, 15);
  doc.text("FRM-GTEC-060", 105, 20, {align:"center"});
  doc.text("Fecha: " + fecha, 160, 10);
  doc.text("Consecutivo: " + consecutivo, 15, 10);
  doc.text("Contrato: " + contrato.value, 15, 40);
  doc.text("Área: " + area.value, 15, 50);
  doc.text("Actividad: " + actividad.value, 15, 60);  
 const firma = firmaSupervisor.toDataURL();
 doc.addImage(firma, "PNG", 15, 200, 60, 30);
  doc.text(nombreSupervisor.value, 15, 235);
  doc.text(cargoSupervisor.value, 15, 242);
  doc.save(consecutivo + ".pdf");
}
function generarGTEC060(){
 const { jsPDF } = window.jspdf;
 const doc = new jsPDF(); 
  const consecutivo = getConsecutivo(); 

  const fecha = new Date().toLocaleDateString();
  doc.text("FRM-GTEC-060", 105, 15, {align:"center"});
  doc.text("Fecha: "+fecha, 150, 25);
  doc.text("Consecutivo: "+consecutivo, 15, 25);  
  doc.text("Contrato: "+contrato.value, 15, 40);
  doc.text("Área: "+area.value, 15, 50);
  doc.text("Actividad: "+actividad.value, 15, 60);  
 const firma = firmaSupervisor.toDataURL();
 doc.addImage(firma, "PNG", 15, 200, 60, 30);  
  doc.text(nombreSupervisor.value, 15, 235);
  doc.text(cargoSupervisor.value, 15, 242);  
  doc.save(consecutivo+".pdf");
}

