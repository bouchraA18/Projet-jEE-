import { useEffect, useState } from "react";
import { getAllMeteo, createMeteo, searchMeteo } from "../services/api";

interface Meteo {
  id: number;
  ville: string;
  temperature: number;
}

export default function MeteoList() {
  const [meteoList, setMeteoList] = useState<Meteo[]>([]);
  const [ville, setVille] = useState<string>("");
  const [temperature, setTemperature] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [searchMode, setSearchMode] = useState<boolean>(false);

  const handleSearch = () => {
    if (!search.trim()) return;

    setLoading(true);
    searchMeteo(search)
      .then(res => setMeteoList(res.data))
      .catch(err => console.error("Erreur recherche:", err))
      .finally(() => setLoading(false));
  };

  const loadData = () => {
    getAllMeteo()
      .then((res) => setMeteoList(res.data))
      .catch((err) => console.error("Erreur:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setLoading(true);
    loadData();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ville || !temperature) return;

    const data = {
      ville: ville.trim(),
      temperature: parseFloat(temperature),
    };

    setLoading(true);
    createMeteo(data)
      .then(() => {
        setVille("");
        setTemperature("");
        setShowForm(false);
        loadData();
      })
      .catch((err) => console.error("Erreur ajout:", err));
  };

  const getWeatherStyle = (temp: number) => {
    if (temp >= 30) return {
      gradient: "linear-gradient(135deg, #FF6B35 0%, #FF8E53 100%)",
      emoji: "☀️",
      label: "Canicule",
      bgColor: "#FFF5F0",
      textColor: "#7C2D12"
    };
    if (temp >= 25) return {
      gradient: "linear-gradient(135deg, #FF9D00 0%, #FFC107 100%)",
      emoji: "🌤️",
      label: "Chaud",
      bgColor: "#FFF9E6",
      textColor: "#92400E"
    };
    if (temp >= 20) return {
      gradient: "linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%)",
      emoji: "🌱",
      label: "Agréable",
      bgColor: "#F1F8E9",
      textColor: "#166534"
    };
    if (temp >= 15) return {
      gradient: "linear-gradient(135deg, #2196F3 0%, #21CBF3 100%)",
      emoji: "⛅",
      label: "Doux",
      bgColor: "#E3F2FD",
      textColor: "#1E40AF"
    };
    if (temp >= 10) return {
      gradient: "linear-gradient(135deg, #3F51B5 0%, #7986CB 100%)",
      emoji: "🌥️",
      label: "Frais",
      bgColor: "#E8EAF6",
      textColor: "#3730A3"
    };
    if (temp >= 5) return {
      gradient: "linear-gradient(135deg, #673AB7 0%, #9575CD 100%)",
      emoji: "🌧️",
      label: "Froid",
      bgColor: "#F3E5F5",
      textColor: "#5B21B6"
    };
    return {
      gradient: "linear-gradient(135deg, #1A237E 0%, #3949AB 100%)",
      emoji: "❄️",
      label: "Glacial",
      bgColor: "#E8EAF6",
      textColor: "#1E1B4B"
    };
  };

  const formatDate = () => {
    return new Date().toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
      padding: "0",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      color: "#fff",
      overflowX: "hidden"
    }}>
      
      {/* Floating Action Button */}
      <button
        onClick={() => setShowForm(true)}
        style={{
          position: "fixed",
          bottom: "2rem",
          right: "2rem",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          border: "none",
          color: "white",
          fontSize: "1.5rem",
          cursor: "pointer",
          boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)",
          zIndex: 100,
          transition: "all 0.3s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 15px 40px rgba(102, 126, 234, 0.6)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 10px 30px rgba(102, 126, 234, 0.4)";
        }}
      >
        +
      </button>

      {/* Header Hero Section - Pleine largeur */}
      <div style={{
        width: "100%",
        margin: "0 0 2rem 0",
        padding: "4rem 2rem",
        background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Animated Background Elements */}
        <div style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(102, 126, 234, 0.2) 0%, transparent 70%)",
          borderRadius: "50%"
        }} />
        
        <div style={{
          position: "absolute",
          bottom: "-50px",
          left: "-50px",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(118, 75, 162, 0.2) 0%, transparent 70%)",
          borderRadius: "50%"
        }} />

        <div style={{ 
          position: "relative", 
          zIndex: 1,
          maxWidth: "1400px",
          margin: "0 auto"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1rem",
            flexWrap: "wrap",
            gap: "2rem"
          }}>
            <div style={{ flex: 1, minWidth: "300px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                <span style={{ 
                  fontSize: "3.5rem", 
                  background: "linear-gradient(135deg, #667eea, #764ba2)", 
                  WebkitBackgroundClip: "text", 
                  WebkitTextFillColor: "transparent",
                  animation: "float 6s ease-in-out infinite"
                }}>
                  🌡️
                </span>
                <h1 style={{
                  margin: 0,
                  fontSize: "3.5rem",
                  fontWeight: 800,
                  background: "linear-gradient(135deg, #fff 0%, #a5b4fc 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  lineHeight: 1.2
                }}>
                  Météo Dashboard
                </h1>
              </div>
              <p style={{
                color: "#CBD5E1",
                fontSize: "1.2rem",
                margin: "0.5rem 0 0 0",
                maxWidth: "800px",
                lineHeight: 1.6
              }}>
                Surveillance météorologique en temps réel • {formatDate()}
              </p>
            </div>
            
            <div style={{
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)",
              padding: "1.5rem 2rem",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              minWidth: "200px"
            }}>
              <div style={{ fontSize: "1rem", color: "#94A3B8", marginBottom: "0.5rem" }}>Villes actives</div>
              <div style={{ fontSize: "3rem", fontWeight: "bold", color: "white", lineHeight: 1 }}>
                {meteoList.length}
              </div>
              <div style={{ fontSize: "0.9rem", color: "#64748B", marginTop: "0.5rem" }}>
                {meteoList.length === 1 ? "ville surveillée" : "villes surveillées"}
              </div>
            </div>
          </div>

          {/* Bouton de recherche */}
               {/* Bouton de recherche - Design transparent et futuriste */}
          <div 
            onClick={() => setSearchMode(true)}
            style={{
              padding: "1rem 1.8rem",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
              color: "white",
              fontWeight: 600,
              border: "1px solid rgba(255, 255, 255, 0.15)",
              cursor: "pointer",
              marginTop: "1.5rem",
              fontSize: "1.1rem",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              display: "inline-flex",
              alignItems: "center",
              gap: "1rem",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
              WebkitBackdropFilter: "blur(10px)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)";
              e.currentTarget.style.borderColor = "rgba(34, 197, 94, 0.4)";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow = 
                "0 15px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(34, 197, 94, 0.2), 0 0 20px rgba(34, 197, 94, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.2)";
            }}
          >
            {/* Effet de bordure animée */}
            <div style={{
              position: "absolute",
              inset: "0",
              borderRadius: "16px",
              padding: "1px",
              background: "linear-gradient(135deg, rgba(34, 197, 94, 0.4), rgba(255, 255, 255, 0.1), rgba(34, 197, 94, 0.4))",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              animation: "borderRotate 3s linear infinite"
            }} />
            
            {/* Icône avec effet spécial */}
            <div style={{
              width: "44px",
              height: "44px",
              background: "rgba(34, 197, 94, 0.15)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(34, 197, 94, 0.3)",
              backdropFilter: "blur(5px)",
              animation: "glow 2s ease-in-out infinite alternate"
            }}>
              <span style={{
                fontSize: "1.5rem",
                background: "linear-gradient(135deg, #5322c5ff, #868fefff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 2px 4px rgba(34, 197, 94, 0.3))"
              }}>
                🔍
              </span>
            </div>
            
            {/* Texte avec effet de dégradé */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <span style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #fff 0%, #c0bbf7ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                Rechercher une ville
              </span>
              <span style={{
                fontSize: "0.85rem",
                color: "rgba(255, 255, 255, 0.6)",
                fontWeight: 400,
                marginTop: "2px"
              }}>
                Cliquez pour ouvrir la recherche
              </span>
            </div>
            
            {/* Flèche indicatrice */}
            <div style={{
              marginLeft: "auto",
              width: "32px",
              height: "32px",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              transition: "all 0.3s ease"
            }}>
              <span style={{
                fontSize: "1rem",
                color: "rgba(255, 255, 255, 0.7)",
                transform: "rotate(-45deg)"
              }}>
                ↗
              </span>
            </div>
          </div>

          {/* Stats Cards - Pleine largeur */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
            marginTop: "3rem"
          }}>
            <div style={{
              background: "rgba(255, 255, 255, 0.03)",
              padding: "1.5rem",
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #EF4444, #F87171)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem"
                }}>
                  🔥
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "#94A3B8" }}>Température max</div>
                  <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "white" }}>
                    {meteoList.length > 0 
                      ? `${Math.max(...meteoList.map(m => m.temperature)).toFixed(1)}°C`
                      : "--°C"
                    }
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              background: "rgba(255, 255, 255, 0.03)",
              padding: "1.5rem",
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #3B82F6, #60A5FA)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem"
                }}>
                  🧊
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "#94A3B8" }}>Température min</div>
                  <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "white" }}>
                    {meteoList.length > 0 
                      ? `${Math.min(...meteoList.map(m => m.temperature)).toFixed(1)}°C`
                      : "--°C"
                    }
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              background: "rgba(255, 255, 255, 0.03)",
              padding: "1.5rem",
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(10px)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #10B981, #34D399)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem"
                }}>
                  📊
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "#94A3B8" }}>Moyenne</div>
                  <div style={{ fontSize: "1.8rem", fontWeight: "bold", color: "white" }}>
                    {meteoList.length > 0 
                      ? `${(meteoList.reduce((a, b) => a + b.temperature, 0) / meteoList.length).toFixed(1)}°C`
                      : "--°C"
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal pour le formulaire d'ajout */}
      {showForm && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(15, 23, 42, 0.95)",
          backdropFilter: "blur(10px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "1rem"
        }}>
          <div style={{
            background: "linear-gradient(135deg, #1E293B 0%, #334155 100%)",
            borderRadius: "24px",
            padding: "2.5rem",
            maxWidth: "500px",
            width: "100%",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            position: "relative"
          }}>
            <button
              onClick={() => setShowForm(false)}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                background: "rgba(255, 255, 255, 0.1)",
                border: "none",
                color: "white",
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)"}
            >
              ✕
            </button>
            
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <div style={{
                width: "80px",
                height: "80px",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                borderRadius: "20px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.5rem",
                animation: "float 4s ease-in-out infinite"
              }}>
                <span style={{ fontSize: "2rem" }}>➕</span>
              </div>
              <h2 style={{
                margin: "0 0 0.5rem 0",
                fontSize: "2rem",
                color: "white",
                fontWeight: 700
              }}>
                Ajouter une ville
              </h2>
              <p style={{ 
                color: "#94A3B8", 
                margin: 0,
                fontSize: "1.1rem",
                lineHeight: 1.6
              }}>
                Suivez la météo d'une nouvelle ville en temps réel
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.5rem" }}>
              <div>
                <label style={{
                  display: "block",
                  marginBottom: "0.75rem",
                  color: "#E2E8F0",
                  fontSize: "1rem",
                  fontWeight: 500
                }}>
                  Nom de la ville
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    placeholder="Ex: Paris, Lyon, Marseille..."
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "1.2rem 1rem 1.2rem 3.5rem",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "2px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "14px",
                      color: "white",
                      fontSize: "1.1rem",
                      outline: "none",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#667eea"}
                    onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                    required
                  />
                  <span style={{
                    position: "absolute",
                    left: "1rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#667eea",
                    fontSize: "1.5rem"
                  }}>
                    🏙️
                  </span>
                </div>
              </div>

              <div>
                <label style={{
                  display: "block",
                  marginBottom: "0.75rem",
                  color: "#E2E8F0",
                  fontSize: "1rem",
                  fontWeight: 500
                }}>
                  Température actuelle
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="22.5"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "1.2rem 3.5rem 1.2rem 1rem",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "2px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "14px",
                      color: "white",
                      fontSize: "1.1rem",
                      outline: "none",
                      transition: "all 0.3s ease"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#667eea"}
                    onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                    required
                  />
                  <span style={{
                    position: "absolute",
                    right: "1rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#667eea",
                    fontWeight: 600,
                    fontSize: "1.3rem"
                  }}>
                    °C
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "1.2rem",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "14px",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  marginTop: "0.5rem",
                  position: "relative",
                  overflow: "hidden"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(102, 126, 234, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {loading ? (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem" }}>
                    <div style={{
                      width: "20px",
                      height: "20px",
                      border: "2px solid white",
                      borderTopColor: "transparent",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite"
                    }} />
                    Enregistrement...
                  </div>
                ) : (
                  "Ajouter la ville"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal pour la recherche - SANS la section "Villes disponibles" */}
      {searchMode && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(15, 23, 42, 0.95)",
          backdropFilter: "blur(10px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2000,
          padding: "1rem"
        }}>
          <div style={{
            background: "linear-gradient(135deg, #1E293B 0%, #334155 100%)",
            borderRadius: "16px",
            padding: "2rem",
            maxWidth: "600px",
            width: "100%",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            position: "relative",
            animation: "modalSlideIn 0.3s ease-out"
          }}>
            <button
              onClick={() => setSearchMode(false)}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                background: "rgba(255, 255, 255, 0.1)",
                border: "none",
                color: "white",
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                fontSize: "1rem",
                zIndex: 1
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                e.currentTarget.style.transform = "rotate(90deg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.transform = "rotate(0deg)";
              }}
            >
              ✕
            </button>
            
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "1rem",
                marginBottom: "0.5rem"
              }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #5b22c5ff 0%, #2416a3ff 100%)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem"
                }}>
                  🔍
                </div>
                <div>
                  <h2 style={{
                    margin: 0,
                    fontSize: "1.5rem",
                    color: "white",
                    fontWeight: 600
                  }}>
                    Recherche de ville
                  </h2>
                  <p style={{ 
                    color: "#94A3B8", 
                    margin: "0.25rem 0 0 0",
                    fontSize: "0.95rem"
                  }}>
                    Trouvez une ville spécifique dans la base de données
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ position: "relative" }}>
                <input
                  type="text"
                  placeholder="Entrez le nom d'une ville..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSearch();
                      setSearchMode(false);
                    }
                  }}
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem 0.875rem 3rem",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "2px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "10px",
                    color: "white",
                    fontSize: "1rem",
                    outline: "none",
                    transition: "all 0.3s ease"
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#2245c5ff"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.1)"}
                  autoFocus
                />
                <span style={{
                  position: "absolute",
                  left: "1rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#3522c5ff",
                  fontSize: "1.2rem"
                }}>
                  🏙️
                </span>
              </div>
            </div>

            {/* Boutons d'action seulement - PAS de section Villes disponibles */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "1fr 1fr", 
              gap: "0.75rem" 
            }}>
              <button
                onClick={() => {
                  handleSearch();
                  setSearchMode(false);
                }}
                disabled={!search.trim()}
                style={{
                  padding: "0.875rem 1.5rem",
                  background: "linear-gradient(135deg, #4022c5ff 0%, #3216a3ff 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  opacity: search.trim() ? 1 : 0.6
                }}
                onMouseEnter={(e) => {
                  if (search.trim()) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(86, 34, 197, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Rechercher
              </button>

              <button
                onClick={() => setSearchMode(false)}
                style={{
                  padding: "0.875rem 1.5rem",
                  background: "rgba(255, 255, 255, 0.05)",
                  color: "#E2E8F0",
                  border: "2px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "10px",
                  fontSize: "1rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Annuler
              </button>
            </div>

            {/* Note informative seulement - PAS de Villes disponibles */}
            <div style={{
              marginTop: "1rem",
              padding: "0.75rem",
              background: "rgba(34, 197, 94, 0.1)",
              borderRadius: "8px",
              border: "1px solid rgba(34, 197, 94, 0.2)",
              fontSize: "0.85rem",
              color: "#b286efff"
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ fontSize: "1rem" }}>💡</span>
                <div>
                  <div style={{ fontWeight: 500, marginBottom: "0.125rem" }}>Astuce</div>
                  <div>Appuyez sur Entrée pour rechercher rapidement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content - Weather Cards - Pleine largeur */}
      <div style={{
        width: "100%",
        padding: "0 2rem 4rem 2rem"
      }}>
        {loading ? (
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "8rem 2rem",
            color: "#94A3B8"
          }}>
            <div style={{
              width: "100px",
              height: "100px",
              border: "4px solid rgba(102, 126, 234, 0.3)",
              borderTopColor: "#667eea",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              marginBottom: "2rem"
            }} />
            <p style={{ fontSize: "1.3rem", margin: 0, fontWeight: 500 }}>Chargement des données météo...</p>
            <p style={{ fontSize: "1rem", color: "#64748B", marginTop: "0.5rem" }}>
              Récupération des dernières mesures
            </p>
          </div>
        ) : meteoList.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "8rem 2rem",
            background: "rgba(255, 255, 255, 0.02)",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            maxWidth: "800px",
            margin: "0 auto"
          }}>
            <div style={{
              width: "150px",
              height: "150px",
              background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)",
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "2rem",
              animation: "pulse 2s ease-in-out infinite"
            }}>
              <span style={{ fontSize: "4rem" }}>🌍</span>
            </div>
            <h3 style={{
              fontSize: "2rem",
              color: "white",
              margin: "0 0 1rem 0",
              fontWeight: 700
            }}>
              Aucune ville suivie
            </h3>
            <p style={{
              color: "#94A3B8",
              fontSize: "1.2rem",
              margin: "0 0 2rem 0",
              maxWidth: "500px",
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.6
            }}>
              Commencez par ajouter une ville pour suivre sa météo en temps réel
            </p>
            <button
              onClick={() => setShowForm(true)}
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                padding: "1.2rem 3rem",
                borderRadius: "14px",
                fontSize: "1.1rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 15px 30px rgba(102, 126, 234, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(102, 126, 234, 0.3)";
              }}
            >
              Ajouter ma première ville
            </button>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
            gap: "2rem",
            maxWidth: "1400px",
            margin: "0 auto"
          }}>
            {meteoList
              .filter(m => m.ville && m.temperature !== null)
              .sort((a, b) => b.temperature - a.temperature)
              .map((m) => {
                const weatherStyle = getWeatherStyle(m.temperature);
                return (
                  <div
                    key={m.id}
                    style={{
                      background: weatherStyle.bgColor,
                      borderRadius: "24px",
                      padding: "2rem",
                      position: "relative",
                      overflow: "hidden",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      cursor: "pointer",
                      border: `1px solid ${weatherStyle.textColor}20`,
                      minHeight: "220px"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-12px) scale(1.02)";
                      e.currentTarget.style.boxShadow = `0 30px 60px -15px ${weatherStyle.textColor}30`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0) scale(1)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {/* Weather gradient overlay */}
                    <div style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "6px",
                      background: weatherStyle.gradient
                    }} />
                    
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                          marginBottom: "1rem"
                        }}>
                          <div style={{
                            width: "60px",
                            height: "60px",
                            background: weatherStyle.gradient,
                            borderRadius: "16px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "2rem",
                            boxShadow: `0 10px 20px ${weatherStyle.textColor}30`
                          }}>
                            {weatherStyle.emoji}
                          </div>
                          <div>
                            <h3 style={{
                              margin: 0,
                              fontSize: "1.8rem",
                              fontWeight: 700,
                              color: weatherStyle.textColor
                            }}>
                              {m.ville}
                            </h3>
                            <div style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.75rem",
                              marginTop: "0.5rem",
                              flexWrap: "wrap"
                            }}>
                              <span style={{
                                fontSize: "0.9rem",
                                background: `${weatherStyle.textColor}15`,
                                padding: "0.4rem 1rem",
                                borderRadius: "20px",
                                color: weatherStyle.textColor,
                                fontWeight: 600,
                                border: `1px solid ${weatherStyle.textColor}30`
                              }}>
                                {weatherStyle.label}
                              </span>
                              <span style={{
                                fontSize: "0.9rem",
                                color: "#64748B",
                                fontWeight: 500
                              }}>
                                ID: {m.id}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div style={{ textAlign: "right", marginLeft: "1rem" }}>
                        <div style={{
                          fontSize: "3.5rem",
                          fontWeight: 800,
                          background: weatherStyle.gradient,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          lineHeight: 1,
                          marginBottom: "0.25rem"
                        }}>
                          {m.temperature.toFixed(1)}°
                        </div>
                        <div style={{
                          fontSize: "1.1rem",
                          color: weatherStyle.textColor,
                          fontWeight: 600,
                          opacity: 0.8
                        }}>
                          Celsius
                        </div>
                      </div>
                    </div>
                    
                    {/* Temperature indicator */}
                    <div style={{ marginTop: "2rem" }}>
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "0.75rem",
                        alignItems: "center"
                      }}>
                        <span style={{ fontSize: "0.9rem", color: "#64748B", fontWeight: 500 }}>Froid</span>
                        <span style={{ fontSize: "0.9rem", color: "#64748B", fontWeight: 500 }}>Tempéré</span>
                        <span style={{ fontSize: "0.9rem", color: "#64748B", fontWeight: 500 }}>Chaud</span>
                      </div>
                      <div style={{
                        height: "8px",
                        background: "linear-gradient(90deg, #3B82F6 0%, #10B981 50%, #EF4444 100%)",
                        borderRadius: "4px",
                        overflow: "hidden",
                        position: "relative"
                      }}>
                        <div style={{
                          height: "100%",
                          width: `${Math.max(5, ((m.temperature + 10) / 40 * 100)).toFixed(2)}%`,
                          background: "rgba(255, 255, 255, 0.9)",
                          borderRadius: "4px",
                          position: "relative"
                        }}>
                          <div style={{
                            position: "absolute",
                            right: "-4px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "8px",
                            height: "8px",
                            background: "white",
                            borderRadius: "50%",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                          }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                );
              })}
          </div>
        )}
      </div>

      {/* Footer - Pleine largeur */}
      <div style={{
        width: "100%",
        padding: "3rem 2rem",
        background: "rgba(255, 255, 255, 0.02)",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        textAlign: "center"
      }}>
        <div style={{ 
          maxWidth: "1400px", 
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2rem"
        }}>
          <div style={{ textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "1.5rem", color: "#667eea" }}>🌤️</span>
              <span style={{ 
                fontSize: "1.2rem", 
                color: "white",
                fontWeight: 600 
              }}>
                Dashboard Météo
              </span>
            </div>
            <p style={{ color: "#94A3B8", margin: 0, fontSize: "0.9rem" }}>
              Surveillance en temps réel • Données météorologiques
            </p>
          </div>
          
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <span style={{ color: "#94A3B8", fontSize: "0.9rem" }}>© 2024</span>
            <span style={{ color: "#94A3B8", fontSize: "0.9rem" }}>•</span>
            <span style={{ color: "#94A3B8", fontSize: "0.9rem" }}>Dernière mise à jour: Aujourd'hui</span>
            <span style={{ color: "#94A3B8", fontSize: "0.9rem" }}>•</span>
            <span style={{ 
              color: "#10B981", 
              fontSize: "0.9rem",
              background: "rgba(16, 185, 129, 0.1)",
              padding: "0.25rem 0.75rem",
              borderRadius: "20px"
            }}>
              ✅ Système actif
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 1;
          }
          50% { 
            transform: scale(1.05);
            opacity: 0.8;
          }
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg);
          }
          50% { 
            transform: translateY(-20px) rotate(5deg);
          }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        ::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 6px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 6px;
          border: 2px solid rgba(15, 23, 42, 0.8);
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #5a6fd8, #6a4190);
        }
        
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        
        input[type=number] {
          -moz-appearance: textfield;
        }
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
          @keyframes borderRotate {
  0% {
    background: "linear-gradient(135deg, rgba(97, 34, 197, 0.4), rgba(255, 255, 255, 0.1), rgba(34, 197, 94, 0.4))";
    transform: "rotate(0deg)";
  }
  100% {
    background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(75, 34, 197, 0.4), rgba(255, 255, 255, 0.1))";
    transform: "rotate(360deg)";
  }
}

@keyframes glow {
  0% {
    box-shadow: "0 0 10px rgba(34, 197, 94, 0.2), inset 0 0 10px rgba(34, 197, 94, 0.1)";
  }
  100% {
    box-shadow: "0 0 20px rgba(34, 197, 94, 0.4), inset 0 0 15px rgba(34, 197, 94, 0.2)";
  }
}
        
        body {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}