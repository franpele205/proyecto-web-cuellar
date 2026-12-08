const puntos = [
  {
    titulo: "Presupuesto claro.",
    texto:
      "Antes de empezar te explicamos qué se hace, con qué materiales y cuánto cuesta cada parte.",
  },
  {
    titulo: "Un responsable por obra.",
    texto:
      "Una persona a cargo que conoce la obra y atiende tus consultas de principio a fin.",
  },
  {
    titulo: "Obra ordenada y señalizada.",
    texto:
      "Cuidamos a vecinos y conductores mientras trabajamos, y dejamos todo limpio al terminar.",
  },
];

const partes = ["Qué se hace", "Con qué materiales", "Cuánto cuesta"];

// Las tres partes del presupuesto, como capas de material
function Capas() {
  return (
    <ul className="presupuesto-capas" aria-hidden="true">
      {partes.map((p) => (
        <li key={p} className="presupuesto-capa">
          {p}
        </li>
      ))}
    </ul>
  );
}

// Un solo recorrido, de principio a fin
function Ruta() {
  const trazado = "M80 720C80 520 560 560 560 380S80 260 80 170S400 40 560 0";
  return (
    <div className="recorrido-dibujo" aria-hidden="true">
      <svg viewBox="0 0 640 720" preserveAspectRatio="none">
        <path d={trazado} fill="none" stroke="#3b4148" strokeWidth="72" vectorEffect="non-scaling-stroke" />
        <path d={trazado} fill="none" stroke="#f3f2ee" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="22 18" vectorEffect="non-scaling-stroke" />
        <path d={trazado} fill="none" stroke="#f5b400" strokeWidth="7" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="recorrido-inicio">Principio</span>
      <span className="recorrido-fin">Fin</span>
    </div>
  );
}

const conos = [
  [500, 690],
  [470, 630],
  [440, 570],
  [410, 510],
  [370, 465],
  [322, 400],
  [322, 330],
  [322, 260],
  [322, 190],
  [322, 120],
  [322, 50],
];

// Corte de carril visto desde arriba: conos, valla y zona de trabajo
function ObraSenalizada() {
  return (
    <svg className="senalizada-dibujo" viewBox="0 0 640 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="valla-rayas" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="40" height="40" fill="#1d2125" />
          <rect width="20" height="40" fill="#f5b400" />
        </pattern>
      </defs>
      <rect width="640" height="720" fill="#bdbab2" />
      <rect x="120" width="400" height="720" fill="#3b4148" />
      <path d="M120 0V720M520 0V720" stroke="#f3f2ee" strokeWidth="6" />
      <path d="M220 610V500M196 530l24-30 24 30" fill="none" stroke="#f3f2ee" strokeWidth="6" />
      <g>
        <rect x="345" y="30" width="170" height="400" fill="#6a7077" />
        <rect x="335" y="430" width="185" height="30" fill="url(#valla-rayas)" />
        {conos.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}l-11 24h22z`} fill="#f5b400" stroke="#1d2125" strokeWidth="2" />
        ))}
      </g>
    </svg>
  );
}

// Cada promesa se apila sobre la anterior, como las capas de una obra.
export default function Approach() {
  return (
    <section id="nosotros" className="nosotros">
      <div className="nosotros-panel panel-amarillo">
        <div className="nosotros-texto">
          <h2 className="titulo">Cómo trabajamos</h2>
          <p className="promesa">{puntos[0].titulo}</p>
          <p className="promesa-nota">{puntos[0].texto}</p>
        </div>
        <div className="nosotros-lamina">
          <Capas />
        </div>
      </div>
      <div className="nosotros-panel panel-asfalto">
        <div className="nosotros-texto">
          <p className="promesa">{puntos[1].titulo}</p>
          <p className="promesa-nota">{puntos[1].texto}</p>
        </div>
        <div className="nosotros-lamina">
          <Ruta />
        </div>
      </div>
      <div className="nosotros-panel panel-hormigon">
        <div className="nosotros-texto">
          <p className="promesa">{puntos[2].titulo}</p>
          <p className="promesa-nota">{puntos[2].texto}</p>
        </div>
        <div className="nosotros-lamina">
          <ObraSenalizada />
        </div>
      </div>
    </section>
  );
}
