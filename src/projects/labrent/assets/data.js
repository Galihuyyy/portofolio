import React from 'react'

const useDataLabrent = () => {

    const alatTersedia = [
        { nama: "Keyboard Mechanical", stok: 10 },
        { nama: "Mouse Wireless", stok: 15 },
        { nama: "Headset Gaming", stok: 8 },
        { nama: "Monitor LED 24 Inch", stok: 5 },
        { nama: "Projector Epson", stok: 2 },
        { nama: "LAN Cable 5m", stok: 20 },
        { nama: "Flashdisk 32GB", stok: 12 },
        { nama: "Kursi Gaming", stok: 6 }
    ]

    const alatTidakTersedia = [
        { nama: "Laptop Lenovo ThinkPad", stok: 0 },
        { nama: "PC Rakitan i5", stok: 0 },
        { nama: "Speaker Portable", stok: 0 },
        { nama: "Webcam Logitech", stok: 0 },
        { nama: "Printer Canon", stok: 0 },
        { nama: "Scanner Epson", stok: 0 },
        { nama: "UPS APC", stok: 0 }
    ]


    return {alatTersedia, alatTidakTersedia}
}

export default useDataLabrent