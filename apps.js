window.compartirWhatsApp = function () {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("STOCK DE PRODUCTOS", 10, 10);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    let y = 25;

    doc.text("Producto", 10, 20);
    doc.text("Categoria", 80, 20);
    doc.text("Cantidad", 150, 20);

    doc.line(10, 22, 200, 22);

    productos.forEach(p => {

        doc.text(String(p.nombre), 10, y);
        doc.text(String(p.categoria), 80, y);
        doc.text(String(p.cantidad), 150, y);

        y += 10;

        if (y > 280) {
            doc.addPage();
            y = 20;
        }
    });

    // crear PDF para descarga
    doc.save("stock.pdf");

    // abrir WhatsApp con mensaje
    const mensaje = encodeURIComponent("Te envío el stock en PDF 📦");
    window.open(`https://wa.me/?text=${mensaje}`, "_blank");
};