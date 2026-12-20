import { useEffect, useRef, useState } from 'react';
import GalleryPage from './GalleryPage';
import ProjectInfo from './ProjectInfo';
import ArrowSvg from '../pictures/Rodykle.svg';
import PlasmaBottom from '../pictures/Plasma3.2.svg';
import { useLang } from '../i18n';

// Ta pati riba kaip CSS (max-width: 768.98px) – kad ir esant trupmeniniam
// ekrano pločiui (pvz. Windows mastelis 125%) JS ir CSS nesiskirtų
const MOBILE_MQ = '(max-width: 768.98px)';

export default function ProjectPage({ project, onBack }) {
  const { t } = useLang();
  const [showGallery, setShowGallery] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [entered, setEntered] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_MQ).matches);
  const videoRef = useRef(null);

  useEffect(() => {
    setLoaded(true);
    setEntered(true);
    const handleResize = () => setIsMobile(window.matchMedia(MOBILE_MQ).matches);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Escape – grįžti į projektų sąrašą
  useEffect(() => {
    if (showGallery) return;
    const onKey = (e) => e.key === 'Escape' && onBack();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showGallery, onBack]);

  if (showGallery) {
    return <GalleryPage project={project} onBack={() => setShowGallery(false)} isMobile={isMobile} />;
  }

  return (
    <div className={`project-page ${loaded ? 'loaded' : ''} ${isMobile ? 'is-mobile' : ''}`}>
      {/* Background for Desktop / Fallback for Mobile */}
      <div className="project-bg">
        {project.video && !isMobile ? (
          <video
            ref={videoRef}
            src={project.video}
            autoPlay
            loop
            muted
            playsInline
            className="project-bg-video"
          />
        ) : !project.video && (project.bgImage || project.image) && !isMobile ? (
          // Projektas be video (pvz. web) – fone nuotrauka
          <img src={project.bgImage || project.image} alt="" className="project-bg-video project-bg-photo" />
        ) : (
          <div className="project-bg-fallback" style={{ background: project.bgColor || '#131026' }}></div>
        )}
        {/* Overlay */}
        <div className="project-bg-overlay" />
      </div>

      {/* Turinys */}
      <div className="project-content">
        {/* Plasma3.2 – toks pat piešinys kaip kompiuterio galerijoje; puslapio
            apačioje už „Nuotraukų galerija“. Telefone ir planšetėje –
            kompiuteryje (≥992px) paslėptas CSS, nes ten fone rodomas projekto video */}
        <img src={PlasmaBottom} alt="" aria-hidden="true" className="project-plasma-bottom" />

        {/* Atgal mygtukas (Top Left Arrow) */}
        <button className={`project-back ${entered ? 'anim-in' : ''}`} onClick={onBack}>
          <img
            src={ArrowSvg}
            alt={t.back}
            className="project-back-arrow"
            style={{
              width: 36,
              height: 36,
              filter: isMobile ? 'sepia(1) saturate(10) hue-rotate(-30deg)' : 'none'
            }}
          />
        </button>

        {/* Red top line — mobile only */}
        <div className={`project-top-line ${entered ? 'anim-in' : ''}`} />

        <div className={`project-title-container ${entered ? 'anim-in' : ''}`}>
          {project.titleSvg ? (
            <img
              src={project.titleSvg}
              alt={project.title}
              className={`project-title-img ${project.titleSmall ? 'project-title-img--small' : ''}`}
            />
          ) : (
            <h1 className="project-title">{project.title}</h1>
          )}
        </div>

        {/* Mobile Inline Video (projektui be video – ekrano nuotrauka) */}
        {isMobile && (project.video || project.image) && (
          <div className={`project-mobile-video-wrap ${entered ? 'anim-in' : ''}`}>
            {project.video ? (
              <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                className="project-mobile-video"
              />
            ) : (
              <img src={project.image} alt={project.title} className="project-mobile-video" />
            )}
          </div>
        )}

        <div className={`project-separator ${entered ? 'anim-in' : ''}`} />

        <ProjectInfo project={project} className={entered ? 'anim-in' : ''} />

        <div className={`project-desc-full ${entered ? 'anim-in' : ''}`}>
          {(project.fullDesc || project.desc || '').split('\n').map((para, i) => (
            <p key={i}>{para.trim()}</p>
          ))}
        </div>


        {/* Link to Gallery + Original Arrow (Bottom Right) */}
        <div className={`project-gallery-link-wrap ${entered ? 'anim-in' : ''}`}>
          <span className="project-gallery-label">{t.gallery}</span>
          <button className="project-gallery-nav-btn" onClick={() => setShowGallery(true)}>
            <img
              src={ArrowSvg}
              alt={t.toGallery}
              className="project-gallery-arrow"
              style={{
                width: 36,
                height: 36,
                filter: isMobile ? 'sepia(1) saturate(10) hue-rotate(-30deg)' : 'none'
              }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}