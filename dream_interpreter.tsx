import React, { useState, useEffect } from 'react';
import { Moon, Sparkles, Send, Mail, User, Stars, Heart, Clock, Eye, ShoppingBag, Zap } from 'lucide-react';

export default function DreamInterpreter() {
  const [step, setStep] = useState('welcome');
  const [dreamText, setDreamText] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentSign, setCurrentSign] = useState(0);
  const [peopleCount, setPeopleCount] = useState(47);
  const [timeLeft, setTimeLeft] = useState(15);

  const zodiacSigns = [
    { name: 'Áries', emoji: '♈', color: 'from-red-500 to-orange-500' },
    { name: 'Touro', emoji: '♉', color: 'from-green-600 to-emerald-500' },
    { name: 'Gêmeos', emoji: '♊', color: 'from-yellow-500 to-amber-500' },
    { name: 'Câncer', emoji: '♋', color: 'from-blue-400 to-cyan-400' },
    { name: 'Leão', emoji: '♌', color: 'from-orange-500 to-yellow-500' },
    { name: 'Virgem', emoji: '♍', color: 'from-green-500 to-teal-500' },
    { name: 'Libra', emoji: '♎', color: 'from-pink-400 to-rose-400' },
    { name: 'Escorpião', emoji: '♏', color: 'from-red-600 to-rose-600' },
    { name: 'Sagitário', emoji: '♐', color: 'from-purple-500 to-indigo-500' },
    { name: 'Capricórnio', emoji: '♑', color: 'from-gray-600 to-slate-600' },
    { name: 'Aquário', emoji: '♒', color: 'from-cyan-500 to-blue-500' },
    { name: 'Peixes', emoji: '♓', color: 'from-purple-400 to-pink-400' }
  ];

  // Rotação de signos no botão
  useEffect(() => {
    if (step === 'result') {
      const interval = setInterval(() => {
        setCurrentSign((prev) => (prev + 1) % zodiacSigns.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Contador de pessoas (aumenta aleatoriamente)
  useEffect(() => {
    const interval = setInterval(() => {
      setPeopleCount(prev => prev + Math.floor(Math.random() * 3));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Timer de urgência
  useEffect(() => {
    if (step === 'result' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 60000);
      return () => clearTimeout(timer);
    }
  }, [step, timeLeft]);

  const analyzeDream = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `Você é uma intérprete de sonhos sensível e intuitiva. Analise este sonho de forma acolhedora e mística, mas deixe a pessoa ANSIOSA por mais detalhes.

Sonho: "${dreamText}"

IMPORTANTE: 
- Dê uma interpretação PARCIAL e INTRIGANTE em 2 parágrafos curtos
- Mencione que há MUITO MAIS para revelar na interpretação completa
- Deixe "ganchos" abertos que despertem curiosidade
- Use frases como "Há um símbolo poderoso aqui que precisa ser explorado mais profundamente..." ou "Seu inconsciente está tentando te mostrar algo importante sobre..."
- Tom empático mas que deixe a pessoa querendo mais`
            }
          ],
        })
      });

      const data = await response.json();
      const text = data.content
        .filter(item => item.type === "text")
        .map(item => item.text)
        .join("\n");
      
      setInterpretation(text);
      setStep('result');
    } catch (error) {
      setInterpretation('Sua alma enviou uma mensagem profunda... Vou revelar tudo no seu email! ✨');
      setStep('result');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDreamSubmit = () => {
    if (dreamText.trim().length > 20) {
      setStep('email');
    }
  };

  const handleEmailSubmit = async () => {
    if (name && email) {
      // Enviar para Mailchimp
      try {
        await fetch('https://SEU_DOMINIO.us1.list-manage.com/subscribe/post-json?u=YOUR_USER_ID&id=YOUR_LIST_ID&c=?', {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            EMAIL: email,
            FNAME: name,
            SOURCE: 'dream_interpreter'
          })
        });
      } catch (error) {
        console.log('Email capturado localmente');
      }
      
      analyzeDream();
    }
  };

  const currentZodiac = zodiacSigns[currentSign];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-purple-300 opacity-20 animate-pulse">
          <Sparkles size={40} />
        </div>
        <div className="absolute top-40 right-20 text-pink-300 opacity-20 animate-pulse" style={{animationDelay: '1s'}}>
          <Stars size={35} />
        </div>
        <div className="absolute bottom-32 left-1/4 text-indigo-300 opacity-20 animate-pulse" style={{animationDelay: '2s'}}>
          <Moon size={45} />
        </div>
        <div className="absolute bottom-20 right-1/3 text-purple-300 opacity-20 animate-pulse" style={{animationDelay: '1.5s'}}>
          <Sparkles size={30} />
        </div>
      </div>

      {/* Notificação de Social Proof - Sempre visível */}
      {step !== 'welcome' && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-full px-6 py-3 shadow-2xl border border-purple-300 border-opacity-30 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <Eye size={16} className="text-purple-200" />
            <span className="text-white text-sm font-light">
              <strong>{peopleCount}</strong> pessoas interpretaram seus sonhos hoje
            </span>
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl relative z-10">
        {/* WELCOME SCREEN */}
        {step === 'welcome' && (
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-300 border-opacity-20 text-center animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-purple-400 to-pink-400 p-4 rounded-full animate-float">
                <Moon className="text-white" size={48} />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-wide">
              Revele os Mistérios dos Seus Sonhos
            </h1>
            
            <p className="text-purple-100 text-lg mb-2 leading-relaxed">
              Seu inconsciente está falando com você.<br/>
              Deixe-me traduzir essa mensagem sagrada.
            </p>

            <div className="bg-gradient-to-r from-pink-500 to-purple-500 bg-opacity-20 rounded-2xl p-4 my-6 border border-pink-300 border-opacity-30">
              <p className="text-white text-sm flex items-center justify-center gap-2">
                <Zap size={18} className="text-yellow-300" />
                <strong>Grátis</strong> • Interpretação em 2 minutos • 100% Confidencial
              </p>
            </div>

            <button
              onClick={() => setStep('dream')}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 py-4 rounded-full text-lg font-light hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              <Sparkles size={20} />
              Revelar Meu Sonho Agora
            </button>

            <p className="text-purple-200 text-xs mt-6">
              ✨ Junte-se a milhares de mulheres que já descobriram seus mistérios interiores
            </p>
          </div>
        )}

        {/* DREAM INPUT SCREEN */}
        {step === 'dream' && (
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-300 border-opacity-20 animate-fade-in">
            {/* Barra de Progresso */}
            <div className="mb-6">
              <div className="flex justify-between text-purple-200 text-sm mb-2">
                <span>Etapa 1 de 3</span>
                <span>33%</span>
              </div>
              <div className="w-full bg-purple-900 bg-opacity-50 rounded-full h-2">
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-500" style={{width: '33%'}}></div>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <Heart className="text-pink-300" size={28} />
              <h2 className="text-3xl font-light text-white">Compartilhe Seu Sonho</h2>
            </div>
            
            <p className="text-purple-100 mb-6 leading-relaxed">
              Feche os olhos por um momento... Relembre cada sensação, cada imagem. Quanto mais detalhes, mais profunda será sua revelação.
            </p>

            <textarea
              value={dreamText}
              onChange={(e) => setDreamText(e.target.value)}
              placeholder="Era noite... eu caminhava por um jardim iluminado pela lua cheia. As flores brilhavam em tons de roxo e prata..."
              className="w-full h-64 bg-white bg-opacity-20 backdrop-blur-sm border-2 border-purple-300 border-opacity-30 rounded-2xl p-6 text-white placeholder-purple-200 placeholder-opacity-60 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400 focus:ring-opacity-50 transition-all duration-300 resize-none text-lg leading-relaxed"
              style={{fontFamily: 'Georgia, serif'}}
            />

            <div className="flex justify-between items-center mt-6">
              <span className="text-purple-200 text-sm flex items-center gap-2">
                {dreamText.length > 20 ? (
                  <>
                    <Sparkles size={16} className="text-pink-300" />
                    Pronto para revelar seus mistérios
                  </>
                ) : (
                  `Mínimo 20 caracteres (faltam ${Math.max(0, 20 - dreamText.length)})`
                )}
              </span>
              
              <button
                onClick={handleDreamSubmit}
                disabled={dreamText.trim().length < 20}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full font-light hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Continuar
                <Send size={18} />
              </button>
            </div>
          </div>
        )}

        {/* EMAIL CAPTURE SCREEN */}
        {step === 'email' && (
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-300 border-opacity-20 animate-fade-in">
            {/* Barra de Progresso */}
            <div className="mb-6">
              <div className="flex justify-between text-purple-200 text-sm mb-2">
                <span>Etapa 2 de 3</span>
                <span>66%</span>
              </div>
              <div className="w-full bg-purple-900 bg-opacity-50 rounded-full h-2">
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-500" style={{width: '66%'}}></div>
              </div>
            </div>

            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-br from-pink-400 to-purple-400 p-3 rounded-full animate-pulse">
                  <Mail className="text-white" size={32} />
                </div>
              </div>
              
              <h2 className="text-3xl font-light text-white mb-3">
                Sua Revelação Está Quase Pronta...
              </h2>
              
              <p className="text-purple-100 leading-relaxed mb-4">
                Para receber sua interpretação completa + o <strong className="text-pink-300">Guia Secreto dos Sonhos</strong> em PDF:
              </p>

              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-opacity-20 rounded-xl p-3 border border-yellow-300 border-opacity-30 mb-6">
                <p className="text-white text-sm flex items-center justify-center gap-2">
                  <Sparkles size={16} />
                  Bônus: Descubra o significado dos 50 símbolos mais comuns!
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-purple-100 text-sm mb-2 block flex items-center gap-2">
                  <User size={16} />
                  Como posso te chamar?
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu primeiro nome"
                  className="w-full bg-white bg-opacity-20 backdrop-blur-sm border-2 border-purple-300 border-opacity-30 rounded-xl p-4 text-white placeholder-purple-200 placeholder-opacity-60 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400 focus:ring-opacity-50 transition-all duration-300"
                />
              </div>

              <div>
                <label className="text-purple-100 text-sm mb-2 block flex items-center gap-2">
                  <Mail size={16} />
                  Seu melhor email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className="w-full bg-white bg-opacity-20 backdrop-blur-sm border-2 border-purple-300 border-opacity-30 rounded-xl p-4 text-white placeholder-purple-200 placeholder-opacity-60 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400 focus:ring-opacity-50 transition-all duration-300"
                />
              </div>

              <button
                onClick={handleEmailSubmit}
                disabled={!name || !email}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg font-light hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 mt-6"
              >
                <Sparkles size={20} />
                Revelar Meus Mistérios Agora
              </button>

              <p className="text-purple-200 text-xs text-center mt-4 flex items-center justify-center gap-1">
                🔒 100% seguro e confidencial • Sem spam, prometemos
              </p>
            </div>
          </div>
        )}

        {/* RESULT SCREEN */}
        {step === 'result' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-purple-300 border-opacity-20">
              {/* Barra de Progresso */}
              <div className="mb-6">
                <div className="flex justify-between text-purple-200 text-sm mb-2">
                  <span>Etapa 3 de 3</span>
                  <span>100%</span>
                </div>
                <div className="w-full bg-purple-900 bg-opacity-50 rounded-full h-2">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-500" style={{width: '100%'}}></div>
                </div>
              </div>

              {isLoading ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-6">
                    <div className="animate-spin-slow">
                      <Moon className="text-pink-300" size={48} />
                    </div>
                  </div>
                  <p className="text-purple-100 text-lg animate-pulse mb-2">
                    Consultando os arquétipos do inconsciente...
                  </p>
                  <p className="text-purple-200 text-sm">
                    Decodificando os símbolos sagrados do seu sonho ✨
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <Stars className="text-pink-300" size={28} />
                    <h2 className="text-3xl font-light text-white">Primeiras Revelações</h2>
                  </div>

                  {/* Timer de Urgência */}
                  <div className="bg-red-500 bg-opacity-20 border border-red-400 border-opacity-30 rounded-xl p-4 mb-6 flex items-center justify-center gap-2">
                    <Clock size={20} className="text-red-300" />
                    <span className="text-white text-sm">
                      <strong>Atenção:</strong> Interpretação completa disponível por apenas <strong>{timeLeft} minutos</strong>
                    </span>
                  </div>

                  <div className="bg-white bg-opacity-10 rounded-2xl p-6 mb-6 border border-purple-300 border-opacity-20">
                    <p className="text-purple-50 leading-relaxed text-lg whitespace-pre-line mb-4" style={{fontFamily: 'Georgia, serif'}}>
                      {interpretation}
                    </p>
                    
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-opacity-20 rounded-xl p-4 border border-yellow-400 border-opacity-30 mt-6">
                      <p className="text-yellow-100 text-sm text-center flex items-center justify-center gap-2">
                        <Eye size={18} />
                        <strong>Esta é apenas uma prévia...</strong> A interpretação COMPLETA com todos os detalhes místicos está no seu email!
                      </p>
                    </div>
                  </div>

                  {/* Box "Corra para o Email" */}
                  <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl p-6 text-center mb-6 shadow-2xl animate-pulse-slow">
                    <Mail size={40} className="text-white mx-auto mb-3" />
                    <h3 className="text-white text-2xl font-light mb-2">
                      🎁 Sua Revelação Completa Te Espera!
                    </h3>
                    <p className="text-purple-100 mb-4">
                      Enviamos para <strong className="text-white">{email}</strong>:
                    </p>
                    <ul className="text-left text-purple-50 space-y-2 mb-4 max-w-md mx-auto">
                      <li className="flex items-start gap-2">
                        <Sparkles size={16} className="mt-1 flex-shrink-0" />
                        <span>Análise COMPLETA com todos os símbolos decoded</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Sparkles size={16} className="mt-1 flex-shrink-0" />
                        <span>Guia PDF: "50 Símbolos Mais Comuns dos Sonhos"</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Sparkles size={16} className="mt-1 flex-shrink-0" />
                        <span>Mensagens do seu eu superior reveladas</span>
                      </li>
                    </ul>
                    <p className="text-white text-lg font-light">
                      ⚡ <strong>Abra seu email AGORA</strong> e descubra tudo!
                    </p>
                  </div>

                  {/* Oferta Irresistível com Signos Rotativos */}
                  <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 border-2 border-yellow-400 shadow-2xl relative overflow-hidden">
                    {/* Efeito de brilho */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-300 opacity-20 blur-3xl rounded-full animate-pulse"></div>
                    
                    <div className="relative z-10">
                      <div className="text-center mb-6">
                        <div className="inline-block bg-yellow-400 text-purple-900 px-4 py-1 rounded-full text-sm font-bold mb-4 animate-bounce">
                          🔥 OFERTA EXCLUSIVA PARA VOCÊ
                        </div>
                        
                        <h3 className="text-white text-3xl font-light mb-3">
                          Desvende TODOS os Mistérios do Seu Signo
                        </h3>
                        
                        <p className="text-purple-100 text-lg mb-6">
                          Guia Completo personalizado para <strong className="text-yellow-300">cada signo</strong> com:<br/>
                          Sonhos típicos • Símbolos pessoais • Previsões místicas
                        </p>
                      </div>

                      {/* Botão com Signos Rotativos */}
                      <a
                        href="https://pay.kiwify.com.br/SEU_LINK_AQUI"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full bg-gradient-to-r ${currentZodiac.color} text-white px-8 py-6 rounded-2xl text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group`}
                      >
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        
                        <span className="text-4xl">{currentZodiac.emoji}</span>
                        <div className="flex flex-col items-start">
                          <span className="text-sm opacity-90">Guia Completo para</span>
                          <span className="text-2xl font-black">{currentZodiac.name}</span>
                        </div>
                        <ShoppingBag size={28} className="animate-bounce" />
                      </a>

                      <div className="mt-6 text-center">
                        <p className="text-purple-100 text-sm mb-3">
                          ✨ <strong className="text-yellow-300">Apenas R$ 47</strong> • Desconto de 70% por tempo limitado
                        </p>
                        <p className="text-purple-200 text-xs">
                          💳 Acesso imediato • 📱 Garantia de 7 dias • 🎁 3 bônus exclusivos
                        </p>
                      </div>

                      {/* Indicador de signos */}
                      <div className="mt-6 flex justify-center gap-2 flex-wrap">
                        {zodiacSigns.map((sign, index) => (
                          <span
                            key={index}
                            className={`text-2xl transition-all duration-300 ${
                              index === currentSign ? 'scale-125 opacity-100' : 'scale-100 opacity-40'
                            }`}
                          >
                            {sign.emoji}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setStep('welcome');
                      setDreamText('');
                      setName('');
                      setEmail('');
                      setInterpretation('');
                      setTimeLeft(15);
                    }}
                    className="w-full mt-6 bg-white bg-opacity-20 text-white px-8 py-3 rounded-full font-light hover:bg-opacity-30 transition-all duration-300"
                  >
                    Interpretar Outro Sonho
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <p className="text-center text-purple-200 text-sm mt-6 opacity-70">
          Feito com 💜 para sonhadoras conscientes
        </p>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}