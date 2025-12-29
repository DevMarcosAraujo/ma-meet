import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './MeetingRoom.css';

const MeetingRoom = () => {
  const { roomCode } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const jitsiContainer = useRef(null);
  const jitsiApi = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showCopyMessage, setShowCopyMessage] = useState(false);

  const handleGoToJoin = useCallback(() => {
    navigate('/join');
  }, [navigate]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    let mounted = true;

    const loadJitsiScript = () => {
      console.log('[Jitsi] Iniciando carregamento...');

      if (window.JitsiMeetExternalAPI) {
        console.log('[Jitsi] API já carregada, inicializando...');
        setTimeout(() => initializeJitsi(), 100);
        return;
      }

      console.log('[Jitsi] Carregando script externo...');
      const script = document.createElement('script');
      script.src = 'https://meet.jit.si/external_api.js';
      script.async = true;
      script.onload = () => {
        console.log('[Jitsi] Script carregado com sucesso');
        if (mounted) {
          setTimeout(() => initializeJitsi(), 100);
        }
      };
      script.onerror = (error) => {
        console.error('[Jitsi] Erro ao carregar script:', error);
        setIsLoading(false);
      };
      document.body.appendChild(script);

      // Timeout de segurança
      setTimeout(() => {
        if (isLoading && mounted) {
          console.error('[Jitsi] Timeout - Script demorou muito para carregar');
          setIsLoading(false);
        }
      }, 15000);
    };

    const initializeJitsi = () => {
      console.log('[Jitsi] Verificando condições de inicialização...');
      console.log('[Jitsi] Mounted:', mounted);
      console.log('[Jitsi] Container:', !!jitsiContainer.current);
      console.log('[Jitsi] API exists:', !!jitsiApi.current);
      console.log('[Jitsi] JitsiMeetExternalAPI:', !!window.JitsiMeetExternalAPI);

      if (!mounted) {
        console.log('[Jitsi] Componente desmontado, abortando');
        return;
      }

      if (!jitsiContainer.current) {
        console.error('[Jitsi] Container não encontrado!');
        setIsLoading(false);
        return;
      }

      if (jitsiApi.current) {
        console.log('[Jitsi] API já inicializada');
        return;
      }

      if (!window.JitsiMeetExternalAPI) {
        console.error('[Jitsi] JitsiMeetExternalAPI não disponível!');
        setIsLoading(false);
        return;
      }

      try {
        console.log('[Jitsi] Iniciando conferência...');
        const domain = 'meet.jit.si';
        const options = {
          roomName: `SalaReuniao_${roomCode}`,
          width: '100%',
          height: '100%',
          parentNode: jitsiContainer.current,
          configOverwrite: {
            startWithAudioMuted: false,
            startWithVideoMuted: false,
            enableWelcomePage: false,
            prejoinPageEnabled: false,
            prejoinConfig: {
              enabled: false,
            },
            disableDeepLinking: true,
            disableInviteFunctions: true,
            subject: 'MA',
            hideConferenceSubject: true,
            hideConferenceTimer: false,
          },
          interfaceConfigOverwrite: {
            SHOW_JITSI_WATERMARK: false,
            SHOW_WATERMARK_FOR_GUESTS: false,
            SHOW_BRAND_WATERMARK: false,
            BRAND_WATERMARK_LINK: '',
            JITSI_WATERMARK_LINK: '',
            DEFAULT_LOGO_URL: '/logo.svg',
            DEFAULT_WELCOME_PAGE_LOGO_URL: '/logo.svg',
            APP_NAME: 'MA',
            NATIVE_APP_NAME: 'MA',
            PROVIDER_NAME: 'MA',
            MOBILE_APP_PROMO: false,
            TOOLBAR_BUTTONS: [
              'microphone',
              'camera',
              'closedcaptions',
              'desktop',
              'fullscreen',
              'fodeviceselection',
              'hangup',
              'chat',
              'recording',
              'livestreaming',
              'etherpad',
              'sharedvideo',
              'settings',
              'raisehand',
              'videoquality',
              'filmstrip',
              'stats',
              'shortcuts',
              'tileview',
              'download',
              'help',
              'mute-everyone',
            ],
          },
          userInfo: {
            displayName: user.name,
          },
        };

        console.log('[Jitsi] Criando instância com options:', options);
        jitsiApi.current = new window.JitsiMeetExternalAPI(domain, options);
        console.log('[Jitsi] Instância criada com sucesso');

        // Injetar CSS customizado para remover logo Jitsi
        setTimeout(() => {
          const iframe = jitsiContainer.current?.querySelector('iframe');
          if (iframe && iframe.contentDocument) {
            const style = iframe.contentDocument.createElement('link');
            style.rel = 'stylesheet';
            style.href = '/custom-jitsi.css';
            iframe.contentDocument.head.appendChild(style);

            // Método alternativo: injetar CSS inline
            const inlineStyle = iframe.contentDocument.createElement('style');
            inlineStyle.textContent = `
              .subject-info-container,
              .subject,
              .watermark,
              [class*="watermark"],
              .leftwatermark,
              .rightwatermark {
                display: none !important;
              }
            `;
            iframe.contentDocument.head.appendChild(inlineStyle);
          }
        }, 2000);

        // Timeout para remover loading mesmo sem evento
        setTimeout(() => {
          if (mounted && isLoading) {
            console.log('[Jitsi] Removendo loading por timeout');
            setIsLoading(false);
          }
        }, 5000);

        jitsiApi.current.addEventListener('videoConferenceJoined', () => {
          console.log('[Jitsi] Evento: videoConferenceJoined');
          if (mounted) {
            setIsLoading(false);
          }
        });

        jitsiApi.current.addEventListener('readyToClose', () => {
          console.log('[Jitsi] Evento: readyToClose');
          if (mounted) {
            handleGoToJoin();
          }
        });

        jitsiApi.current.addEventListener('videoConferenceLeft', () => {
          console.log('[Jitsi] Evento: videoConferenceLeft');
        });

      } catch (error) {
        console.error('[Jitsi] Erro ao inicializar:', error);
        setIsLoading(false);
      }
    };

    loadJitsiScript();

    return () => {
      mounted = false;
      if (jitsiApi.current) {
        jitsiApi.current.dispose();
        jitsiApi.current = null;
      }
    };
  }, [roomCode, user?.name, handleGoToJoin]);

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    setShowCopyMessage(true);
    setTimeout(() => setShowCopyMessage(false), 2000);
  };

  const handleLeave = () => {
    if (jitsiApi.current) {
      jitsiApi.current.executeCommand('hangup');
    }
    navigate('/join');
  };

  return (
    <div className="meeting-room">
      <div className="meeting-header">
        <div className="header-left">
          <img src="/logo.svg" alt="Logo" className="header-logo" />
          <div className="room-info">
            <span className="room-label">Código:</span>
            <span className="room-code">{roomCode}</span>
            <button onClick={copyRoomCode} className="btn-copy" title="Copiar código">
              📋
            </button>
            {showCopyMessage && <span className="copy-message">Copiado!</span>}
          </div>
        </div>
        <button onClick={handleLeave} className="btn-leave">
          ❌ Sair da Reunião
        </button>
      </div>

      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Carregando sala de reunião...</p>
        </div>
      )}

      <div ref={jitsiContainer} className="jitsi-container" />
    </div>
  );
};

export default MeetingRoom;
