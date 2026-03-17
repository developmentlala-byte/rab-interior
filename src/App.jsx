
import React, { useState, useMemo } from 'react';
import { 
  Plus, Trash2, Download, ChevronDown, ChevronUp, 
  Home, Layout, Calculator, Layers, Info, CheckCircle2, X,
  User, MapPin
} from 'lucide-react';

// Master Data Lengkap dari PDF
const MASTER_DATA = [
  // DIPAN
  { id: 'd1', category: 'Bedroom', name: 'DIPAN 120X200 (INCLUDE 2 STORAGE)', price: 7200000, unit: 'unit', spec: 'Multiplex 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'd2', category: 'Bedroom', name: 'DIPAN 160X200 (INCLUDE 4 STORAGE)', price: 9600000, unit: 'unit', spec: 'Multiplex 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'd3', category: 'Bedroom', name: 'DIPAN 180X200 (INCLUDE 4 STORAGE)', price: 20000000, unit: 'unit', spec: 'Multiplex 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'd4', category: 'Bedroom', name: 'DIPAN 200X200 (INCLUDE STORAGE)', price: 32000000, unit: 'unit', spec: 'Multiplex 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'd5', category: 'Bedroom', name: 'TATAMI BED CUSTOM', price: 4000000, unit: 'm²', spec: 'Multiplex 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'h1', category: 'Bedroom', name: 'HEADBOARD BUSA FABRIC 5CM', price: 2500000, unit: 'm²', spec: 'Finishing Kain Vienna' },
  { id: 'h2', category: 'Bedroom', name: 'HEADBOARD BUSA FABRIC 10CM', price: 3000000, unit: 'm²', spec: 'Finishing Kain Vienna' },
  
  // WALL PANEL
  { id: 'w1', category: 'Wall Panel', name: 'WALL PANEL PLAIN TEXTURE', price: 2300000, unit: 'm²', spec: 'Multiplex 9 mm + Hpl Taco FA (List Tali Air Aluminum)' },
  { id: 'w2', category: 'Wall Panel', name: 'WALL PANEL PLAIN SOLID COLOR', price: 2000000, unit: 'm²', spec: 'Multiplek 9 mm + Hpl Taco AA & TH (Tali Air Aluminum)' },
  { id: 'w3', category: 'Wall Panel', name: 'WALL PANEL RANDOM', price: 2500000, unit: 'm²', spec: 'Multiplek 9 mm + Hpl Taco AA & TH' },
  { id: 'w4', category: 'Wall Panel', name: 'WALL PANEL KISI KISI MULTIPLEK', price: 2500000, unit: 'm²', spec: 'Multiplek 9 mm + Hpl Taco AA & TH' },
  { id: 'w5', category: 'Wall Panel', name: 'WALL PANEL KISI KISI WPC', price: 1300000, unit: 'm²', spec: 'WPC Panel 16 cm Lebar, Tebal 2.2 cm' },
  { id: 'w6', category: 'Wall Panel', name: 'WALL PANEL MOULDING', price: 750000, unit: 'm²', spec: 'Gypsum List 3-5cm' },
  { id: 'w7', category: 'Wall Panel', name: 'WALL PANEL TV DOUBLE LAYER', price: 3000000, unit: 'm²', spec: 'Multiplex 9 mm + Hpl Taco AA & TH' },
  { id: 'w8', category: 'Wall Panel', name: 'WALL PANEL TV SINGLE LAYER', price: 2500000, unit: 'm²', spec: 'Multiplek 9 mm + Hpl Taco AA & TH' },
  { id: 'w9', category: 'Wall Panel', name: 'CERMIN BEVEL', price: 2000000, unit: 'm²', spec: 'Cermin tebal 5 mm Bevel 2,5 cm' },

  // KITCHEN
  { id: 'k1', category: 'Kitchen', name: 'KITCHEN SET STANDARD', price: 3000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'k2', category: 'Kitchen', name: 'KITCHEN SET PREMIUM (TACO/AICA)', price: 4000000, unit: 'm\'', spec: 'Multiplex 18 mm + Hpl Taco NT, RE / AICA' },
  { id: 'k3', category: 'Kitchen', name: 'KITCHEN SET KLASIK DUCO', price: 4500000, unit: 'm\'', spec: 'Multiplex 18 mm + Finishing Duco / Cat Semprot' },
  { id: 'k4', category: 'Kitchen', name: 'KITCHEN SET KLASIK PVC DUCO', price: 5500000, unit: 'm\'', spec: 'Multiplek 18 mm + Lis Kayu Finishing Duco' },
  { id: 'k5', category: 'Kitchen', name: 'KITCHEN SET PVC ANTI AIR', price: 4500000, unit: 'm\'', spec: 'PVC Board 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'k6', category: 'Kitchen', name: 'KITCHEN SET ALUMINIUM/ACP', price: 6000000, unit: 'm\'', spec: 'ACP Solid Color 3 mm + Multiplek + Halo 2x2' },
  { id: 'mi1', category: 'Kitchen', name: 'MEJA ISLAND', price: 4000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'mi2', category: 'Kitchen', name: 'MEJA ISLAND DOUBLE FUNCTION', price: 5000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'mi3', category: 'Kitchen', name: 'MEJA ISLAND DOUBLE FACE', price: 4500000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'mb1', category: 'Kitchen', name: 'MEJA BAR', price: 3000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },

  // CABINET & WARDROBE
  { id: 'l1', category: 'Laundry', name: 'KABINET LAUNDRY PVC', price: 4500000, unit: 'm\'', spec: 'PVC Board 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'l2', category: 'Laundry', name: 'KABINET LAUNDRY MULTIPLEK', price: 3000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'wd1', category: 'Wardrobe', name: 'WARDROBE STANDARD MULTIPLEK', price: 3000000, unit: 'm²', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'wd2', category: 'Wardrobe', name: 'WARDROBE PVC', price: 4500000, unit: 'm²', spec: 'PVC Board 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'cb1', category: 'Cabinet', name: 'CREDENZA 40-160 CM', price: 2200000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'cb2', category: 'Cabinet', name: 'KABINET TV', price: 2200000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'cb3', category: 'Cabinet', name: 'KABINET SEPATU', price: 2500000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'cb4', category: 'Cabinet', name: 'KABINET MEJA RIAS', price: 2800000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'cb5', category: 'Cabinet', name: 'KABINET BAWAH TANGGA', price: 4500000, unit: 'm²', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'cb6', category: 'Cabinet', name: 'AMBALAN', price: 1000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'bn1', category: 'Bench', name: 'BENCH CUSTOM', price: 3000000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  { id: 'bn2', category: 'Bench', name: 'BENCH BUSA DUDUKAN SCM', price: 3750000, unit: 'm\'', spec: 'Multiplek 18 mm + Hpl Taco AA,G,D,FC,TH,B' },
  
  // ELECTRICAL & TOP TABLE
  { id: 'e1', category: 'Electrical', name: 'STOP KONTAK', price: 400000, unit: 'titik', spec: 'Instalasi Kabel 2x2,5mm' },
  { id: 'e2', category: 'Electrical', name: 'INSTALASI LAMPU', price: 400000, unit: 'titik', spec: 'Instalasi Kabel 2x1,5mm' },
  { id: 'e3', category: 'Electrical', name: 'LED STRIPE', price: 200000, unit: 'm\'', spec: 'Led Stripe, Trafo, Saklar Bulat' },
  { id: 'tt1', category: 'Top Table', name: 'GRANITE TILE 120x60', price: 750000, unit: 'm\'', spec: 'Sandimas DBS Niro' },
  { id: 'tt2', category: 'Top Table', name: 'MARMER STONE CHINA', price: 3000000, unit: 'm\'', spec: 'Carara / Black China 1,5 mm' },
  { id: 'tt3', category: 'Top Table', name: 'SOLID SURFACE', price: 2500000, unit: 'm\'', spec: 'Acrylic Resin Lokal 1,2 mm' },
  { id: 'tt4', category: 'Top Table', name: 'QUADRA', price: 4300000, unit: 'm\'', spec: 'Quadra Lokal 1.2mm' },

  // ADD-ONS
  { id: 'ao1', category: 'Add-on', name: 'ADD ON PINTU KACA CLEAR/ES/MORU', price: 1000000, unit: 'm²', spec: 'Kaca Clear/Es/Moru 5 mm' },
  { id: 'ao2', category: 'Add-on', name: 'ADD ON PINTU CERMIN BEVEL', price: 1200000, unit: 'm²', spec: 'Cermin 5 mm Bevel' },
  { id: 'ao3', category: 'Add-on', name: 'ADD ON DALAM FULL HPL', price: 750000, unit: 'm²', spec: 'Full Lapisan Hpl Taco AA,G,D,FC,TH' },
  { id: 'ao4', category: 'Add-on', name: 'ADD ON SENSOR LAMP', price: 750000, unit: 'unit', spec: 'Switcher + Rumah Lampu' },
];

const FLOORS = ['Lantai 1', 'Lantai 2', 'Lantai 3'];

export default function App() {
  const [activeFloor, setActiveFloor] = useState('Lantai 1');
  const [expandedRooms, setExpandedRooms] = useState({});
  const [items, setItems] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  
  // Customer Data
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  
  // Custom Rooms State
  const [customRooms, setCustomRooms] = useState({
    'Lantai 1': [],
    'Lantai 2': [],
    'Lantai 3': []
  });
  
  // States for adding a new room
  const [isAddingRoom, setIsAddingRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  
  // States for deleting a room
  const [roomToDelete, setRoomToDelete] = useState(null);

  // Toggle Room Accordion
  const toggleRoom = (roomName) => {
    setExpandedRooms(prev => ({
      ...prev,
      [`${activeFloor}-${roomName}`]: !prev[`${activeFloor}-${roomName}`]
    }));
  };

  // Add Room
  const handleAddRoom = () => {
    if (!newRoomName.trim()) return;
    const roomName = newRoomName.trim();
    
    setCustomRooms(prev => {
      const currentRooms = prev[activeFloor] || [];
      // Prevent exact duplicates
      if (currentRooms.find(r => r.toLowerCase() === roomName.toLowerCase())) return prev;
      
      return {
        ...prev,
        [activeFloor]: [...currentRooms, roomName]
      };
    });
    
    setNewRoomName('');
    setIsAddingRoom(false);
    // Auto expand newly added room
    setExpandedRooms(prev => ({ ...prev, [`${activeFloor}-${roomName}`]: true }));
  };

  // Delete Room
  const confirmDeleteRoom = () => {
    if (!roomToDelete) return;
    
    // Remove items belonging to this room
    setItems(prev => prev.filter(i => !(i.floor === activeFloor && i.room === roomToDelete)));
    
    // Remove room from customRooms
    setCustomRooms(prev => ({
      ...prev,
      [activeFloor]: prev[activeFloor].filter(r => r !== roomToDelete)
    }));
    
    setRoomToDelete(null);
  };

  // Add Item to Room
  const addItem = (room) => {
    const newItem = {
      id: Math.random().toString(36).substr(2, 9),
      floor: activeFloor,
      room: room,
      masterId: MASTER_DATA[0].id,
      qty: 1
    };
    setItems([...items, newItem]);
    if (!expandedRooms[`${activeFloor}-${room}`]) {
      toggleRoom(room);
    }
  };

  // Update Item
  const updateItem = (id, field, value) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  // Remove Item
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Calculations
  const calculatedData = useMemo(() => {
    const floorTotals = {};
    const roomTotals = {};
    let grandTotal = 0;

    FLOORS.forEach(f => floorTotals[f] = 0);
    FLOORS.forEach(f => {
      if (customRooms[f]) {
        customRooms[f].forEach(r => roomTotals[`${f}-${r}`] = 0);
      }
    });

    items.forEach(item => {
      const master = MASTER_DATA.find(m => m.id === item.masterId);
      if (master) {
        const itemTotal = master.price * item.qty;
        
        // Safety check in case item belongs to a renamed/deleted structure historically
        if (roomTotals[`${item.floor}-${item.room}`] === undefined) {
           roomTotals[`${item.floor}-${item.room}`] = 0;
        }
        
        roomTotals[`${item.floor}-${item.room}`] += itemTotal;
        floorTotals[item.floor] += itemTotal;
        grandTotal += itemTotal;
      }
    });

    return { floorTotals, roomTotals, grandTotal };
  }, [items, customRooms]);

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
  };

  // Export to PDF
  const handleExportPDF = async () => {
    if (items.length === 0) {
      // Use fallback custom UI for alerts or simply return empty logic to avoid iframe errors
      return; 
    }
    
    setIsExporting(true);
    
    // Helper function to load script
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    try {
      if (!window.jspdf) {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js');
      }

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;
      
      // Modern Header Accent Bar
      doc.setFillColor(37, 99, 235); // Blue-600
      doc.rect(0, 0, pageWidth, 8, 'F');
      
      // Title
      doc.setTextColor(37, 99, 235);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text("QUOTATION", 14, 28);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.setFont('helvetica', 'normal');
      doc.text("Rencana Anggaran Biaya (RAB) Interior", 14, 34);

      // Company Name
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text("langitlangit.id", pageWidth - 14, 28, { align: 'right' });
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(150, 150, 150);
      doc.text("Interior Design & Build", pageWidth - 14, 34, { align: 'right' });

      // Customer Info Section
      doc.setTextColor(40, 40, 40);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text("DIPERSIAPKAN UNTUK:", 14, 46);
      
      doc.setFont('helvetica', 'normal');
      doc.text(customerName || '- Nama Klien Belum Diisi -', 14, 52);
      
      const splitAddress = doc.splitTextToSize(customerAddress || '- Alamat Belum Diisi -', 90);
      doc.text(splitAddress, 14, 57);

      // Document Info Section
      doc.setFont('helvetica', 'bold');
      doc.text("TANGGAL:", 140, 46);
      doc.setFont('helvetica', 'normal');
      doc.text(new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }), 140, 52);

      doc.setFont('helvetica', 'bold');
      doc.text("GRAND TOTAL:", 140, 64);
      doc.setFontSize(16);
      doc.setTextColor(37, 99, 235);
      doc.text(formatCurrency(calculatedData.grandTotal), 140, 72);

      // Divider line
      doc.setDrawColor(220, 220, 220);
      doc.line(14, 80, pageWidth - 14, 80);

      let startY = 90;

      FLOORS.forEach(floor => {
        const floorItems = items.filter(i => i.floor === floor);
        if (floorItems.length === 0) return;

        // Add Floor Title
        doc.setFontSize(14);
        doc.setTextColor(30, 41, 59);
        doc.setFont('helvetica', 'bold');
        doc.text(floor.toUpperCase(), 14, startY);
        startY += 6;

        const tableBody = [];
        const roomsInFloor = customRooms[floor] || [];
        
        roomsInFloor.forEach(room => {
          const roomItems = floorItems.filter(i => i.room === room);
          if (roomItems.length === 0) return;

          // Room Header Row
          tableBody.push([
            { 
              content: room.toUpperCase(), 
              colSpan: 5, 
              styles: { 
                fillColor: [241, 245, 249], 
                textColor: [30, 41, 59], 
                fontStyle: 'bold',
                cellPadding: 4
              } 
            }
          ]);

          roomItems.forEach(ri => {
            const master = MASTER_DATA.find(m => m.id === ri.masterId);
            tableBody.push([
              master.name,
              master.spec,
              ri.qty.toString() + ' ' + master.unit,
              formatCurrency(master.price),
              formatCurrency(ri.qty * master.price)
            ]);
          });

          // Subtotal Row
          tableBody.push([{ 
            content: `Subtotal ${room}: ${formatCurrency(calculatedData.roomTotals[`${floor}-${room}`] || 0)}`, 
            colSpan: 5, 
            styles: { 
              halign: 'right', 
              fontStyle: 'bold', 
              textColor: [37, 99, 235],
              fillColor: [255, 255, 255]
            } 
          }]);
        });

        doc.autoTable({
          startY: startY,
          head: [['PEKERJAAN', 'SPESIFIKASI', 'VOL', 'HARGA', 'TOTAL']],
          body: tableBody,
          theme: 'grid',
          headStyles: { 
            fillColor: [30, 41, 59], 
            textColor: [255, 255, 255],
            fontSize: 9,
            fontStyle: 'bold',
            halign: 'center'
          },
          styles: { 
            fontSize: 8,
            cellPadding: 4,
            lineColor: [226, 232, 240],
            lineWidth: 0.1
          },
          columnStyles: {
            0: { cellWidth: 45 },
            1: { cellWidth: 'auto' },
            2: { cellWidth: 15, halign: 'center' },
            3: { cellWidth: 32, halign: 'right' },
            4: { cellWidth: 35, halign: 'right' },
          },
          margin: { top: 30, left: 14, right: 14 },
        });

        startY = doc.lastAutoTable.finalY + 15;
        if (startY > 250) {
          doc.addPage();
          // Re-draw header accent on new page
          doc.setFillColor(37, 99, 235);
          doc.rect(0, 0, pageWidth, 8, 'F');
          startY = 20;
        }
      });

      // Footer Pagination
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.setFont('helvetica', 'normal');
        doc.text(
          `Dokumen di-generate oleh Kalkulator RAB Interior - Halaman ${i} dari ${pageCount}`, 
          pageWidth / 2, 
          doc.internal.pageSize.height - 10, 
          { align: 'center' }
        );
      }

      const fileName = `RAB_Interior_${customerName ? customerName.replace(/\s+/g, '_') : 'Proyek'}_${new Date().getTime()}.pdf`;
      doc.save(fileName);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const currentFloorRooms = customRooms[activeFloor] || [];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8 overflow-y-auto relative">
      
      {/* Delete Confirmation Modal */}
        <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Calculator className="text-blue-600" />
              Kalkulator RAB Interior
            </h1>
            <p className="text-slate-500">Estimasi biaya desain & pengerjaan interior custom</p>
          </div>
          <button 
            onClick={handleExportPDF}
            disabled={isExporting || items.length === 0}
            className={`flex items-center gap-2 text-white px-6 py-2.5 rounded-xl shadow-lg transition-all active:scale-95 ${
              isExporting || items.length === 0 ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
            title={items.length === 0 ? "Tambahkan data terlebih dahulu" : "Ekspor RAB ke PDF"}
          >
            <Download size={20} />
            {isExporting ? 'Mengekspor...' : 'Export PDF'}
          </button>
        </header>

        {/* Customer Info Form */}
        <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6 border border-slate-200 mb-8">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <User size={20} className="text-blue-500" />
            Informasi Pelanggan / Proyek
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block tracking-wider flex items-center gap-1.5">
                <User size={14} /> Nama Pelanggan
              </label>
              <input 
                type="text"
                placeholder="Masukkan nama pelanggan..."
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block tracking-wider flex items-center gap-1.5">
                <MapPin size={14} /> Alamat Proyek
              </label>
              <input 
                type="text"
                placeholder="Masukkan alamat proyek atau nama perumahan..."
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-4 border border-slate-200">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Lantai</h2>
              <div className="space-y-1">
                {FLOORS.map(f => (
                  <button
                    key={f}
                    onClick={() => { setActiveFloor(f); setIsAddingRoom(false); setNewRoomName(''); }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                      activeFloor === f 
                      ? 'bg-blue-50 text-blue-700 font-semibold ring-1 ring-blue-200' 
                      : 'hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Layers size={18} />
                      {f}
                    </div>
                    <span className="text-xs bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      {formatCurrency(calculatedData.floorTotals[f])}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-6 text-white">
              <p className="text-blue-100 text-sm mb-1">Estimasi Total Keseluruhan</p>
              <h3 className="text-2xl font-bold">{formatCurrency(calculatedData.grandTotal)}</h3>
              <div className="mt-4 pt-4 border-t border-white/20 flex items-center gap-2 text-xs text-blue-100">
                <Info size={14} />
                Sudah termasuk material & jasa tukang.
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                <h2 className="font-bold flex items-center gap-2">
                  <Layout className="text-slate-400" size={20} />
                  Daftar Pekerjaan - {activeFloor}
                </h2>
                <div className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  Total Lantai: {formatCurrency(calculatedData.floorTotals[activeFloor])}
                </div>
              </div>

              {currentFloorRooms.length === 0 && !isAddingRoom ? (
                <div className="bg-white p-10 md:p-16 text-center border-b border-slate-100">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-400">
                    <Layout size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Belum Ada Ruangan</h3>
                  <p className="text-slate-500 max-w-sm mx-auto mt-3 mb-8">
                    Mulai dengan menambahkan ruangan baru untuk menyusun rencana anggaran di {activeFloor}.
                  </p>
                  <button 
                    onClick={() => setIsAddingRoom(true)}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-sm"
                  >
                    <Plus size={20} />
                    Tambah Ruangan Pertama
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {currentFloorRooms.map(room => {
                    const isExpanded = expandedRooms[`${activeFloor}-${room}`];
                    const roomItems = items.filter(i => i.floor === activeFloor && i.room === room);
                    const roomTotal = calculatedData.roomTotals[`${activeFloor}-${room}`] || 0;

                    return (
                      <div key={room} className="group">
                        <div 
                          className={`flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 transition-colors ${isExpanded ? 'bg-slate-50/50' : ''}`}
                          onClick={() => toggleRoom(room)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-1.5 rounded-lg transition-colors ${roomItems.length > 0 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                              <CheckCircle2 size={16} />
                            </div>
                            <div>
                              <span className="font-semibold text-slate-800">{room}</span>
                              {roomItems.length > 0 && (
                                <span className="ml-2 text-xs text-slate-400">({roomItems.length} item)</span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-sm font-medium ${roomTotal > 0 ? 'text-slate-900' : 'text-slate-300'}`}>
                              {formatCurrency(roomTotal)}
                            </span>
                            
                            <div className="flex items-center gap-1">
                              <button 
                                onClick={(e) => { e.stopPropagation(); setRoomToDelete(room); }}
                                className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-all md:opacity-0 md:group-hover:opacity-100"
                                title="Hapus Ruangan"
                              >
                                <Trash2 size={16} />
                              </button>
                              {isExpanded ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                            </div>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="p-4 bg-white space-y-4 border-t border-slate-100">
                            {roomItems.map((item) => {
                              const master = MASTER_DATA.find(m => m.id === item.masterId);
                              return (
                                <div key={item.id} className="flex flex-col md:flex-row gap-6 p-5 rounded-xl border border-slate-100 bg-slate-50/30 relative shadow-sm hover:shadow-md transition-shadow">
                                  <div className="flex-1 space-y-4">
                                    <div>
                                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 block tracking-wider">Jenis Pekerjaan</label>
                                      <select
                                        value={item.masterId}
                                        onChange={(e) => updateItem(item.id, 'masterId', e.target.value)}
                                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                                      >
                                        {Array.from(new Set(MASTER_DATA.map(m => m.category))).map(cat => (
                                          <optgroup key={cat} label={cat}>
                                            {MASTER_DATA.filter(m => m.category === cat).map(m => (
                                              <option key={m.id} value={m.id}>{m.name}</option>
                                            ))}
                                          </optgroup>
                                        ))}
                                      </select>
                                    </div>
                                    
                                    <div className="bg-white p-3 rounded-lg border border-slate-100">
                                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block tracking-wider">Spesifikasi Lengkap</label>
                                      <p className="text-sm text-slate-700 leading-relaxed font-medium">
                                        {master?.spec}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="md:w-56 flex flex-row md:flex-col gap-4 justify-between items-end border-t border-slate-100 md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0">
                                    <div className="w-full">
                                      <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 block md:text-right tracking-wider">Volume ({master?.unit})</label>
                                      <div className="flex items-center gap-2 md:justify-end">
                                        <input 
                                          type="number"
                                          min="0.1"
                                          step="0.1"
                                          value={item.qty}
                                          onChange={(e) => updateItem(item.id, 'qty', parseFloat(e.target.value) || 0)}
                                          className="w-24 md:text-right bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
                                        />
                                        <span className="text-xs text-slate-500 font-medium">{master?.unit}</span>
                                      </div>
                                    </div>
                                    <div className="text-right flex-1 md:flex-none">
                                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Total Item</div>
                                      <div className="text-base font-bold text-blue-700">{formatCurrency((master?.price || 0) * item.qty)}</div>
                                      <div className="text-[10px] text-slate-400 mt-0.5">{formatCurrency(master?.price || 0)} / {master?.unit}</div>
                                    </div>
                                    <button 
                                      onClick={() => removeItem(item.id)}
                                      className="p-2.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all absolute top-2 right-2 md:relative md:top-auto md:right-auto"
                                      title="Hapus Pekerjaan"
                                    >
                                      <Trash2 size={20} />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}

                            <button 
                              onClick={() => addItem(room)}
                              className="w-full py-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide mt-4"
                            >
                              <Plus size={18} />
                              Tambah Pekerjaan di {room}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Add Room Form / Button - Rendered at bottom if rooms exist or currently adding */}
              {(currentFloorRooms.length > 0 || isAddingRoom) && (
                <div className="p-4 border-t border-slate-100 bg-slate-50/30">
                  {isAddingRoom ? (
                    <div className="p-4 bg-white rounded-xl border border-blue-200 shadow-sm flex flex-col sm:flex-row items-center gap-3">
                      <input 
                        autoFocus
                        type="text" 
                        placeholder="Nama Ruangan (ex: Dapur Bersih)"
                        value={newRoomName}
                        onChange={e => setNewRoomName(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleAddRoom()}
                        className="flex-1 w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button 
                          onClick={handleAddRoom} 
                          className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Simpan
                        </button>
                        <button 
                          onClick={() => { setIsAddingRoom(false); setNewRoomName(''); }} 
                          className="px-3 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
                          title="Batal"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setIsAddingRoom(true)}
                      className="w-full py-3.5 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-semibold"
                    >
                      <Plus size={20} />
                      Tambah Ruangan Baru
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info Section */}
        <section className="mt-12 bg-white rounded-2xl p-6 md:p-8 border border-slate-200">
          <h4 className="font-bold mb-6 text-lg flex items-center gap-2">
            <Info size={22} className="text-blue-500" />
            Metode Pengukuran Material
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-sm text-slate-600">
            <div className="space-y-3 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-bold text-[10px] uppercase tracking-wider">m' (Meter Lari)</span>
              <p className="leading-relaxed">Digunakan untuk pekerjaan yang memiliki dimensi panjang dominan seperti <strong>Kitchen Set, Kabinet, atau Meja Bar</strong>.</p>
            </div>
            <div className="space-y-3 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full font-bold text-[10px] uppercase tracking-wider">m² (Meter Persegi)</span>
              <p className="leading-relaxed">Digunakan untuk luasan permukaan seperti <strong>Wall Panel, Wardrobe, atau Lantai</strong> (Panjang x Tinggi/Lebar).</p>
            </div>
            <div className="space-y-3 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 rounded-full font-bold text-[10px] uppercase tracking-wider">Unit / Titik</span>
              <p className="leading-relaxed">Digunakan untuk item furnitur lepasan seperti <strong>Dipan</strong> atau jasa instalasi teknis seperti <strong>Stop Kontak</strong>.</p>
            </div>
          </div>
        </section>

        <footer className="mt-16 text-center text-slate-400 text-sm pb-12">
          &copy; {new Date().getFullYear()} Interior RAB Management System. <br/>
          <span className="text-xs mt-1 block italic text-slate-300">Seluruh spesifikasi material mengikuti standar produksi Multiplek 18mm & Finishing HPL Taco.</span>
        </footer>
      </div>
    </div>
  );
}
