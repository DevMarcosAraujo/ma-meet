import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './JoinMeeting.css';

const JoinMeeting = () => {
  const [roomCode, setRoomCode] = useState('');
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleJoinMeeting = (e) => {
    e.preventDefault();
    if (roomCode.trim()) {
      navigate(`/meeting/${roomCode}`);
    }
  };

  const handleCreateMeeting = () => {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase();
    navigate(`/meeting/${code}`);
  };

  return (
    <div className="join-container">
      <div className="join-header">
        <h1>🎥 Sala de Reunião</h1>
        {user && (
          <div className="user-info">
            <span>Olá, {user.name}</span>
            <button onClick={logout} className="btn-logout">Sair</button>
          </div>
        )}
      </div>

      <div className="join-content">
        <div className="join-card">
          <h2>Criar nova reunião</h2>
          <p>Inicie uma reunião instantânea</p>
          <button onClick={handleCreateMeeting} className="btn-primary btn-large">
            ➕ Nova Reunião
          </button>
        </div>

        <div className="divider">
          <span>OU</span>
        </div>

        <div className="join-card">
          <h2>Participar de uma reunião</h2>
          <p>Digite o código de acesso</p>

          <form onSubmit={handleJoinMeeting}>
            <div className="form-group">
              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="Digite o código da reunião"
                className="input-large"
              />
            </div>

            <button type="submit" className="btn-primary btn-large" disabled={!roomCode.trim()}>
              🚪 Entrar na Reunião
            </button>
          </form>
        </div>
      </div>

      <div className="features">
        <h3>Recursos disponíveis:</h3>
        <div className="features-grid">
          <div className="feature-item">📹 Vídeo HD</div>
          <div className="feature-item">🎤 Áudio</div>
          <div className="feature-item">💬 Chat</div>
          <div className="feature-item">🖥️ Compartilhar tela</div>
        </div>
      </div>
    </div>
  );
};

export default JoinMeeting;
