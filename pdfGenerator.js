function generarFrm060(){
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

function generarInspeccion(){
 const { jsPDF } = window.jspdf;
 const doc = new jsPDF();

 doc.text("FORMATO DE INSPECCIÓN", 105, 20, {align:"center"});
 doc.text("Inspector: "+inspector.value, 20, 40);
 doc.text("Hallazgos: "+hallazgos.value, 20, 60);

 const firma = firmaInspector.toDataURL();
 doc.addImage(firma, "PNG", 20, 200, 60, 30);

 doc.text(nombreInspector.value, 20, 235);
 doc.text(cargoInspector.value, 20, 242);

 doc.save("inspeccion.pdf");
}
function generarMantenimiento(){
 const { jsPDF } = window.jspdf;
 const doc = new jsPDF();

 const fecha = new Date().toLocaleDateString();

 doc.text("FORMATO DE MANTENIMIENTO", 105, 20, {align:"center"});
 doc.text("Fecha: " + fecha, 20, 30);

 doc.text("Equipo: " + equipo.value, 20, 50);
 doc.text("Técnico: " + tecnico.value, 20, 60);
 doc.text("Trabajo: " + trabajo.value, 20, 70);

 const firma = firmaTecnico.toDataURL();
 doc.addImage(firma, "PNG", 20, 200, 60, 30);

 doc.text(nombreTecnico.value, 20, 235);
 doc.text(cargoTecnico.value, 20, 242);

 doc.save("mantenimiento.pdf");
}
function generarResponsable(){
 const { jsPDF } = window.jspdf;
 const doc = new jsPDF();
  const fecha = new Date().toLocaleDateString();
  doc.text("FORMATO DE RESPONSABLE", 105, 20, {align:"center"});
  doc.text("Fecha: " + fecha, 20, 30);
  doc.text("Proyecto: " + proyecto.value, 20, 50);
  doc.text("Responsable: " + responsable.value, 20, 60);
  doc.text("Descripción: " + descripcion.value, 20, 70);    
  const firma = firmaResponsable.toDataURL();
  doc.addImage(firma, "PNG", 20, 200, 60, 30);
  doc.text(nombreResponsable.value, 20, 235);
  doc.text(cargoResponsable.value, 20, 242);
  doc.save("responsable.pdf");
}


