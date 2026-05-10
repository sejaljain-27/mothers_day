import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function MothersPage() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleUnlock = (e) => {
    e.preventDefault();
    const cleanName = name.trim().toLowerCase();
    
    // Define the valid names that can unlock pages
    const validNames = ["rekha", "usha", "diksha", "aarchi", "sarika", "kanta", "saloni", "maa", "mummy"];
    
    if (validNames.includes(cleanName)) {
      // Map aliases
      if (cleanName === "maa" || cleanName === "mummy") {
        navigate("/rekha");
      } else {
        navigate(`/${cleanName}`);
      }
    } else {
      setError("Tribute not found. Please check the spelling and try again.");
    }
  };

  return (
    <div className="ice-theme page-transition">
      <div className="ice-particles"></div>
      <section className="section mothers-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="wrap text-center" style={{ maxWidth: '400px', width: '100%' }}>
          <header className="section__head" data-aos="fade-down">
            <h2 className="ice-title">Unlock Tribute</h2>
            <p className="ice-subtitle" style={{ color: 'var(--color-text)' }}>Enter their first name to view the personalized tribute.</p>
          </header>
          
          <form onSubmit={handleUnlock} className="unlock-form" data-aos="fade-up" data-aos-delay="200" style={{ marginTop: '2rem' }}>
            <div className="input-group">
              <input 
                type="text" 
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="Enter Name..."
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  fontSize: '1.2rem',
                  borderRadius: '30px',
                  border: '1px solid rgba(255,255,255,0.4)',
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  color: 'var(--color-text)',
                  outline: 'none',
                  textAlign: 'center',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                }}
              />
              <button 
                type="submit" 
                style={{
                  width: '100%',
                  marginTop: '1.5rem',
                  padding: '1rem',
                  borderRadius: '30px',
                  border: 'none',
                  background: 'var(--color-primary)',
                  color: 'white',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 15px rgba(230, 92, 123, 0.4)',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Unlock ❤️
              </button>
            </div>
            {error && (
              <p className="error-text" style={{ color: '#ff4d4d', marginTop: '1rem', fontSize: '0.95rem', fontWeight: '500' }}>
                {error}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
