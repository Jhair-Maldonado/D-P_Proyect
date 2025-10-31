import { useState, useRef, useEffect } from "react";
import {
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  useMediaQuery,
  useTheme,
  Typography,
  Divider,
  Chip,
  CircularProgress,
} from "@mui/material";
import { Chat, Close } from "@mui/icons-material";

/**
 * ChatWidget con motor de respuestas simulado (sin IA).
 * - Intents por keywords
 * - Búsqueda en FAQ con word-overlap
 * - Indicador "bot escribiendo"
 * - Suggested replies (chips)
 * - Persistencia en localStorage
 */

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem("supraline_chat");
      return saved ? JSON.parse(saved) : [{ text: "👋 ¡Hola! Soy SupraBot. ¿En qué puedo ayudarte hoy?", sender: "bot" }];
    } catch {
      return [{ text: "👋 ¡Hola! Soy SupraBot. ¿En qué puedo ayudarte hoy?", sender: "bot" }];
    }
  });
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // Persistencia
  useEffect(() => {
    localStorage.setItem("supraline_chat", JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---------- Conocimiento local (ajusta/expande aquí) ----------
  // Intents: keywords -> response (can be template or function)
  const intents = [
    {
      name: "greeting",
      keywords: ["hola", "buenos", "buenas", "hello", "hi"],
      response: "¡Hola! 👋 ¿En qué puedo ayudarte hoy? Puedo ayudarte con precios, envíos, estado de pedido y soporte.",
      suggestions: ["Ver productos", "Estado de mi pedido", "Soporte"],
    },
    {
      name: "pricing",
      keywords: ["precio", "precios", "coste", "costo", "cuesta"],
      response: "Puedes ver los precios en la sección *Productos*. ¿Quieres que abra la página de productos?",
      suggestions: ["Ir a Productos", "¿Ofrecen descuentos?"],
    },
    {
      name: "support",
      keywords: ["soporte", "ayuda", "asistencia", "atención"],
      response: "Nuestro soporte está disponible 24/7. Puedes enviar un mensaje aquí o visitar la página de Soporte.",
      suggestions: ["Abrir Soporte", "Enviar mensaje"],
    },
    {
      name: "shipping",
      keywords: ["envío", "envios", "entrega", "llegará", "llegar"],
      response: "Normalmente los envíos tardan entre 24 y 72 horas dependiendo de la ubicación. ¿Quieres rastrear un pedido?",
      suggestions: ["Rastrear pedido", "Tiempo de entrega"],
    },
    {
      name: "orders",
      keywords: ["pedido", "orden", "estado", "rastrear", "tracking"],
      response: "Puedes revisar el estado de tus pedidos en tu perfil -> Mis pedidos. ¿Deseas que te recuerde cómo hacerlo?",
      suggestions: ["Cómo revisar pedidos", "Contactar soporte"],
    },
  ];

  // FAQ simple (array Q/A). Motor buscará mejor coincidencia
  const faq = [
    { q: "¿Cuánto tarda el envío?", a: "Los envíos tardan entre 24 y 72 horas según la zona." },
    { q: "¿Puedo devolver un producto?", a: "Sí, dispones de 7 días hábiles para solicitar devolución o cambio." },
    { q: "¿Cómo rastreo mi pedido?", a: "Ingresa a tu perfil, sección 'Mis pedidos' y usa el número de seguimiento." },
    { q: "¿Tienen garantía?", a: "Todos los productos tienen garantía de 6 meses a 1 año según el fabricante." },
    { q: "¿Cómo contacto soporte?", a: "Puedes usar este chat o enviar un correo a soporte@supraline.com." },
  ];

  // ---------- Helpers: limpieza y medida de similitud ----------
  const normalize = (s = "") =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s]/g, "")
      .trim();

  // Simple word-overlap score between user text and target text
  function wordOverlapScore(a = "", b = "") {
    const sa = new Set(normalize(a).split(/\s+/));
    const sb = new Set(normalize(b).split(/\s+/));
    if (!sa.size || !sb.size) return 0;
    let overlap = 0;
    sa.forEach((w) => {
      if (sb.has(w)) overlap++;
    });
    return overlap / Math.max(sa.size, sb.size); // 0..1
  }

  // ---------- Motor local de respuestas ----------
  async function getBotReply(userText) {
    const text = normalize(userText);

    // 1) Intent matching by keyword (priority)
    for (const intent of intents) {
      for (const kw of intent.keywords) {
        if (text.includes(normalize(kw))) {
          return { reply: intent.response, suggestions: intent.suggestions || [] };
        }
      }
    }

    // 2) FAQ fuzzy match (word overlap)
    let best = { idx: -1, score: 0 };
    faq.forEach((item, idx) => {
      const score = wordOverlapScore(item.q, userText);
      if (score > best.score) best = { idx, score };
    });
    if (best.score >= 0.35) {
      return { reply: faq[best.idx].a, suggestions: ["Más preguntas frecuentes", "Contactar soporte"] };
    }

    // 3) Keyword fallback for short queries (single words)
    if (text.split(" ").length <= 3) {
      if (text.includes("producto") || text.includes("productos") || text.includes("catalogo")) {
        return { reply: "Puedes ver todos nuestros productos en la sección Productos.", suggestions: ["Ver productos"] };
      }
      if (text.includes("carrito") || text.includes("comprar")) {
        return { reply: "Tu carrito está en /carrito. ¿Quieres que lo abra?", suggestions: ["Abrir carrito"] };
      }
    }

    // 4) Fallback: pedir clarificación y ofrecer acciones
    return {
      reply:
        "Lo siento, no entendí exactamente eso. ¿Quieres que te muestre nuestras preguntas frecuentes o que te transfiera a un agente humano?",
      suggestions: ["Mostrar FAQ", "Contactar agente"],
    };
  }

  // ---------- Interacción: enviar mensaje y recibir respuesta simulada ----------
  const handleSend = async (textToSend = null) => {
    const text = (textToSend ?? input).trim();
    if (!text) return;
    // enviar mensaje del usuario
    const userMsg = { text, sender: "user", time: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSuggestions([]); // limpiar sugerencias

    // mostrar indicador "escribiendo"
    setIsTyping(true);

    // simular latencia variable (más realista)
    const latency = 600 + Math.floor(Math.random() * 900); // 600..1500ms

    try {
      const result = await new Promise((resolve) => {
        setTimeout(async () => {
          const replyObj = await getBotReply(text);
          resolve(replyObj);
        }, latency);
      });

      // insertar la respuesta
      setMessages((prev) => [...prev, { text: result.reply, sender: "bot", time: Date.now() }]);

      // sugerencias (si las hay)
      if (result.suggestions && result.suggestions.length) {
        setSuggestions(result.suggestions.slice(0, 5));
      } else {
        setSuggestions([]);
      }
    } catch (err) {
      console.error("Error procesando la respuesta del bot:", err);
      setMessages((prev) => [
        ...prev,
        { text: "⚠️ Ocurrió un error procesando la respuesta.", sender: "bot", time: Date.now() },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // soporte: manejar click en sugerencia
  const handleSuggestionClick = (s) => {
    // si la sugerencia es una acción conocida, podrías mapearla; por ahora envía el texto como user message
    handleSend(s);
  };

  // Autoscroll al abrir
  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [open]);

  return (
    <>
      <Fab
        color="primary"
        onClick={() => setOpen(true)}
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          boxShadow: 4,
          transition: "0.3s",
          "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
          zIndex: 1300,
        }}
      >
        <Chat />
      </Fab>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        fullScreen={fullScreen}
        PaperProps={{
          sx: {
            borderRadius: fullScreen ? 0 : 3,
            height: fullScreen ? "100vh" : 540,
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <DialogTitle
          sx={{
            bgcolor: "primary.main",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: 1.2,
            px: 2,
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            Chat de Soporte
          </Typography>
          <Button color="inherit" onClick={() => setOpen(false)} startIcon={<Close />} sx={{ textTransform: "none" }}>
            Cerrar
          </Button>
        </DialogTitle>

        <Divider />

        <DialogContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", p: 2, bgcolor: theme.palette.background.default }}>
          <Box sx={{ flexGrow: 1, overflowY: "auto", pr: 1 }}>
            {messages.map((msg, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                  mb: 1.25,
                }}
              >
                <Box
                  sx={{
                    bgcolor: msg.sender === "user" ? theme.palette.primary.main : (theme.palette.mode === "dark" ? theme.palette.grey[800] : theme.palette.grey[200]),
                    color: msg.sender === "user" ? "white" : theme.palette.text.primary,
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    maxWidth: "78%",
                    boxShadow: 1,
                    fontSize: "0.95rem",
                    wordBreak: "break-word",
                  }}
                >
                  {msg.text}
                </Box>
              </Box>
            ))}

            {/* Indicador de escritura */}
            {isTyping && (
              <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 1 }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    px: 2,
                    py: 0.75,
                    borderRadius: 2,
                    bgcolor: theme.palette.mode === "dark" ? theme.palette.grey[800] : theme.palette.grey[200],
                  }}
                >
                  <CircularProgress size={16} sx={{ mr: 1 }} />
                  <Typography variant="body2" color="text.secondary">SupraBot está escribiendo...</Typography>
                </Box>
              </Box>
            )}

            <div ref={messagesEndRef} />
          </Box>

          {/* Suggested chips (si existen) */}
          {suggestions.length > 0 && (
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
              {suggestions.map((s, idx) => (
                <Chip key={idx} label={s} onClick={() => handleSuggestionClick(s)} clickable />
              ))}
            </Box>
          )}

          {/* Input */}
          <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Escribe tu mensaje..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <Button
              variant="contained"
              onClick={() => handleSend()}
              disabled={!input.trim()}
              sx={{ px: 3, fontWeight: "bold", textTransform: "none" }}
            >
              Enviar
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
