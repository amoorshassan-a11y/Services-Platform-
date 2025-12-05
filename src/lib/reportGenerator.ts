import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import PptxGenJS from 'pptxgenjs';
import html2canvas from 'html2canvas';

// Helper function to capture chart as image
export const captureChartAsImage = async (chartId: string): Promise<string | null> => {
    try {
        const chartElement = document.getElementById(chartId);
        if (!chartElement) {
            console.warn(`Chart element with id "${chartId}" not found`);
            return null;
        }

        // Wait a moment for any animations to finish
        await new Promise(resolve => setTimeout(resolve, 500));

        const canvas = await html2canvas(chartElement, {
            backgroundColor: '#ffffff',
            scale: 2, // Higher quality
            logging: false,
            useCORS: true,
            allowTaint: true,
            onclone: (clonedDoc) => {
                const clonedElement = clonedDoc.getElementById(chartId);
                if (clonedElement) {
                    clonedElement.style.display = 'block'; // Ensure visible
                }
            }
        });

        return canvas.toDataURL('image/png');
    } catch (error) {
        console.error('Error capturing chart:', error);
        return null;
    }
};

export const generatePDF = (title: string, columns: string[], data: any[][], language: 'en' | 'ar' = 'en') => {
    try {
        console.log('Generating PDF with:', { title, columns, dataRows: data.length });

        if (!data || data.length === 0) {
            alert('No data available to generate PDF report.');
            return;
        }

        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        // Header Background
        doc.setFillColor(79, 70, 229); // Indigo-600
        doc.rect(0, 0, 297, 20, 'F');

        // Title
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text(title, 14, 13);

        // Date
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, 250, 13);

        // Reset Text Color
        doc.setTextColor(0, 0, 0);

        // Add Table
        autoTable(doc, {
            head: [columns],
            body: data,
            startY: 30,
            styles: {
                fontSize: 10,
                cellPadding: 4,
                font: 'helvetica',
            },
            headStyles: {
                fillColor: [79, 70, 229],
                textColor: 255,
                fontStyle: 'bold',
                halign: 'center',
            },
            columnStyles: {
                0: { halign: 'center' },
            },
            alternateRowStyles: {
                fillColor: [243, 244, 246],
            },
            theme: 'grid',
            margin: { top: 30 },
        });

        // Footer
        const pageCount = doc.internal.pages.length - 1;
        doc.setFontSize(8);
        doc.setTextColor(150);
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.text(`Page ${i} of ${pageCount} - Ministry of Education Platform`, 14, 200);
        }

        console.log('PDF generated successfully, saving...');
        doc.save(`${title.toLowerCase().replace(/\s+/g, '_')}_report.pdf`);
        console.log('PDF saved');
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF report. Please check the console for details.');
    }
};

export const exportToExcel = (title: string, data: any[]) => {
    try {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
        XLSX.writeFile(workbook, `${title.toLowerCase().replace(/\s+/g, '_')}_export.xlsx`);
    } catch (error) {
        console.error('Error exporting to Excel:', error);
        alert('Error exporting to Excel. Please check the console for details.');
    }
};

export const exportToPPT = async (title: string, columns: string[], data: any[][]) => {
    try {
        const pptx = new PptxGenJS();
        pptx.layout = 'LAYOUT_WIDE';

        // Master Slide Definition
        pptx.defineSlideMaster({
            title: 'MASTER_SLIDE',
            background: { color: 'F3F4F6' },
            objects: [
                { rect: { x: 0, y: 0, w: '100%', h: 0.75, fill: { color: '4F46E5' } } },
                { text: { text: 'Ministry of Education Platform', options: { x: 0.5, y: 0.15, fontSize: 18, color: 'FFFFFF', bold: true } } }
            ]
        });

        // Title Slide
        const slide1 = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
        slide1.addText(title, { x: 1, y: 2, w: '80%', h: 1, fontSize: 44, align: 'center', color: '1E1B4B', bold: true });
        slide1.addText(`Generated on: ${new Date().toLocaleDateString()}`, { x: 1, y: 3.5, w: '80%', fontSize: 18, align: 'center', color: '6B7280' });

        // Data Slide
        const slide2 = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
        slide2.addText('Data Overview', { x: 0.5, y: 1, w: '90%', fontSize: 24, color: '1E1B4B', bold: true });

        // Create table data for PPT
        const tableData: any[] = [
            columns.map(col => ({ text: col, options: { fill: { color: '4F46E5' }, color: 'FFFFFF', bold: true, align: 'center' as const } })),
            ...data.map(row => row.map(cell => ({ text: String(cell), options: { fill: { color: 'FFFFFF' }, color: '374151', align: 'left' as const } })))
        ];

        slide2.addTable(tableData, {
            x: 0.5,
            y: 1.8,
            w: '93%',
            colW: [1.5, 2.5, 2, 1.5, 1.5],
            fontSize: 10,
            border: { pt: 1, color: 'E5E7EB' },
            autoPage: true,
            verbose: false
        });

        await pptx.writeFile({ fileName: `${title.toLowerCase().replace(/\s+/g, '_')}_presentation.pptx` });
    } catch (error) {
        console.error('Error exporting to PPT:', error);
        alert('Error exporting to PowerPoint. Please check the console for details.');
    }
};

// Generate PDF with Charts
export const generatePDFWithCharts = async (
    title: string,
    columns: string[],
    data: any[][],
    chartImages: { id: string; title: string }[],
    language: 'en' | 'ar' = 'en'
) => {
    try {
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        // Header Background
        doc.setFillColor(79, 70, 229);
        doc.rect(0, 0, 297, 20, 'F');

        // Title
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text(title, 14, 13);

        // Date
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, 250, 13);

        doc.setTextColor(0, 0, 0);

        let currentY = 30;

        // Add Charts
        for (const chartInfo of chartImages) {
            const chartImage = await captureChartAsImage(chartInfo.id);
            if (chartImage) {
                // Add chart title
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text(chartInfo.title, 14, currentY);
                currentY += 8;

                // Add chart image
                doc.addImage(chartImage, 'PNG', 14, currentY, 120, 70);
                currentY += 80;

                // Add new page if needed
                if (currentY > 180) {
                    doc.addPage();
                    currentY = 20;
                }
            }
        }

        // Add Table on new page
        if (data.length > 0) {
            doc.addPage();
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('Data Table', 14, 20);

            autoTable(doc, {
                head: [columns],
                body: data,
                startY: 30,
                styles: {
                    fontSize: 10,
                    cellPadding: 4,
                    font: 'helvetica',
                },
                headStyles: {
                    fillColor: [79, 70, 229],
                    textColor: 255,
                    fontStyle: 'bold',
                    halign: 'center',
                },
                alternateRowStyles: {
                    fillColor: [243, 244, 246],
                },
                theme: 'grid',
            });
        }

        // Footer
        const pageCount = doc.internal.pages.length - 1;
        doc.setFontSize(8);
        doc.setTextColor(150);
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.text(`Page ${i} of ${pageCount} - Ministry of Education Platform`, 14, 200);
        }

        doc.save(`${title.toLowerCase().replace(/\s+/g, '_')}_analytics_report.pdf`);
    } catch (error) {
        console.error('Error generating PDF with charts:', error);
        alert('Error generating PDF report with charts. Please check the console for details.');
    }
};

// Generate PPT with Charts
export const exportToPPTWithCharts = async (
    title: string,
    columns: string[],
    data: any[][],
    chartImages: { id: string; title: string }[]
) => {
    try {
        const pptx = new PptxGenJS();
        pptx.layout = 'LAYOUT_WIDE';

        // Master Slide
        pptx.defineSlideMaster({
            title: 'MASTER_SLIDE',
            background: { color: 'F3F4F6' },
            objects: [
                { rect: { x: 0, y: 0, w: '100%', h: 0.75, fill: { color: '4F46E5' } } },
                { text: { text: 'Ministry of Education Platform', options: { x: 0.5, y: 0.15, fontSize: 18, color: 'FFFFFF', bold: true } } }
            ]
        });

        // Title Slide
        const slide1 = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
        slide1.addText(title, { x: 1, y: 2, w: '80%', h: 1, fontSize: 44, align: 'center', color: '1E1B4B', bold: true });
        slide1.addText(`Generated on: ${new Date().toLocaleDateString()}`, { x: 1, y: 3.5, w: '80%', fontSize: 18, align: 'center', color: '6B7280' });

        // Chart Slides
        for (const chartInfo of chartImages) {
            const chartImage = await captureChartAsImage(chartInfo.id);
            if (chartImage) {
                const chartSlide = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
                chartSlide.addText(chartInfo.title, { x: 0.5, y: 1, w: '90%', fontSize: 24, color: '1E1B4B', bold: true });
                chartSlide.addImage({ data: chartImage, x: 1.5, y: 1.8, w: 7, h: 4 });
            }
        }

        // Data Table Slide
        if (data.length > 0) {
            const dataSlide = pptx.addSlide({ masterName: 'MASTER_SLIDE' });
            dataSlide.addText('Data Overview', { x: 0.5, y: 1, w: '90%', fontSize: 24, color: '1E1B4B', bold: true });

            const tableData: any[] = [
                columns.map(col => ({ text: col, options: { fill: { color: '4F46E5' }, color: 'FFFFFF', bold: true, align: 'center' as const } })),
                ...data.map(row => row.map(cell => ({ text: String(cell), options: { fill: { color: 'FFFFFF' }, color: '374151', align: 'left' as const } })))
            ];

            dataSlide.addTable(tableData, {
                x: 0.5,
                y: 1.8,
                w: 9,
                fontSize: 10,
                border: { pt: 1, color: 'E5E7EB' },
                autoPage: true,
            });
        }

        await pptx.writeFile({ fileName: `${title.toLowerCase().replace(/\s+/g, '_')}_analytics_presentation.pptx` });
    } catch (error) {
        console.error('Error exporting to PPT with charts:', error);
        alert('Error exporting to PowerPoint with charts. Please check the console for details.');
    }
};
