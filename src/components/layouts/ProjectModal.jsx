import React, { useState, useEffect } from 'react';
import { CgWebsite } from 'react-icons/cg';
import { FiX, FiGithub } from 'react-icons/fi'; // Install react-icons jika belum: npm install react-icons

const ProjectModal = ({ isOpen, onClose, project }) => {
  // State untuk mengontrol animasi penutupan
  const [isClosing, setIsClosing] = useState(false);

  // Fungsi untuk menangani penutupan dengan animasi
  const handleClose = () => {
    setIsClosing(true);
    // Tunggu animasi selesai (300ms) sebelum memanggil onClose dari props
    setTimeout(() => {
      onClose();
      setIsClosing(false); // Reset state untuk pembukaan berikutnya
    }, 300);
  };

  // Mencegah scroll di background saat modal terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);


  if (!isOpen) return null;

  return (
    // Overlay
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black/50 mt-12 bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity duration-300"
    >
      {/* Modal Content */}
      <div
        onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat diklik di dalam
        className={`bg-zinc-900 border border-violet-500/50 rounded-4xl shadow-2xl shadow-violet-500/20 w-full max-w-xl transform transition-transform duration-300 ${isClosing ? 'animate-out' : 'animate-in'}`}
      >
        {/* --- GAMBAR PROYEK --- */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-62 object-cover object-top"
        />

        <div className="p-6 flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            <button
              onClick={handleClose}
              className="text-zinc-400 hover:text-white transition-colors p-2 rounded-full hover:bg-zinc-700 -mt-2 -mr-2"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* --- DESKRIPSI LENGKAP --- */}
          <div className="w-full text-zinc-300 text-base max-h-32 overflow-scroll">
            <p className="leading-relaxed">
              {project.fullDescription}
            </p>

          </div>

          <div className="button">
            {project.publishUrl &&
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 font-semibold bg-violet-600 p-3 px-5 rounded-full w-full cursor-pointer border border-transparent hover:bg-violet-700 transition-colors text-black"
              >
                <CgWebsite />
                <span>Go To Website</span>
              </a>
            }
            {project.publishSource &&
              <a
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 font-semibold bg-violet-600 p-3 px-5 rounded-full w-full cursor-pointer border border-transparent hover:bg-violet-700 transition-colors text-black"
              >
                <FiGithub />
                <span>Go To Source</span>
              </a>
            }
            {project.withDemo &&
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 font-semibold bg-violet-600 p-3 px-5 rounded-full w-full cursor-pointer border border-transparent hover:bg-violet-700 transition-colors text-black"
              >
                <CgWebsite />
                <span>Go To Demo</span>
              </a>
            }

            {(!project.publishUrl && !project.publishSource && !project.withDemo) &&
              <div role="alert" className=" mx-auto max-w-2xl rounded-2xl border border-amber-400/60 bg-amber-500/10 text-amber-200 backdrop-blur shadow-[0_0_0_1px_rgba(255,255,255,0.03)]  p-4 md:p-5 " >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 9v4" /><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z" /><path d="M12 16h.01" /></svg>
                  </div>

                  <div className="flex-1 max-h-24 overflow-scroll">
                    <h3 className="text-amber-200 font-semibold leading-tight">
                      Akses Demo Dinonaktifkan
                    </h3>
                    <p className="text-sm text-amber-200/80 mt-1.5">
                      Maaf, demo/website tidak dapat ditampilkan karena proyek ini adalah
                      dashboard internal. Fitur preview dinonaktifkan untuk menjaga
                      keamanan dan kerahasiaan data.
                    </p>
                  </div>
                </div>
              </div>
            }

          </div>

        </div>
      </div>
      {/* CSS untuk animasi */}
      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
        
        @keyframes scaleOut {
          from { transform: scale(1); opacity: 1; }
          to { transform: scale(0.95); opacity: 0; }
        }
        .animate-out {
          animation: scaleOut 0.3s ease-in forwards;
        }
      `}</style>
    </div>
  );
};

export default ProjectModal;