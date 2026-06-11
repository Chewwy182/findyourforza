import { useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { cars } from "./data/cars";
import { driverStyles } from "./data/styles";
import type { Car, DriverStyle } from "./types";

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function titleFromSlug(value = "") {
  const style = driverStyles.find((s) => slug(s.name) === value);
  const make = [...new Set(cars.map((c) => c.make))].find((m) => slug(m) === value);
  return style?.name ?? make ?? value;
}

function getCarUrl(car: Car) {
  return `/car/${car.id}`;
}

function getRecommendedCars(style: string) {
  return cars
    .filter((car) => car.styles.includes(style as DriverStyle))
    .sort((a, b) => b.roadBias - a.roadBias)
    .slice(0, 8);
}

function getSimilarCars(car: Car) {
  return cars
    .filter((otherCar) => otherCar.id !== car.id)
    .map((otherCar) => {
      let score = 0;
      if (otherCar.make === car.make) score += 3;
      if (otherCar.type === car.type) score += 3;
      if (otherCar.classLetter === car.classLetter) score += 2;
      car.styles.forEach((style) => {
        if (otherCar.styles.includes(style)) score += 2;
      });
      score += 10 - Math.abs(otherCar.roadBias - car.roadBias);
      score += 5 - Math.abs(otherCar.dirtBias - car.dirtBias);
      return { car: otherCar, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((result) => result.car);
}

function ButtonLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link to={to} className="gold-button">{children}</Link>;
}

function Page({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <main className="page-shell">
      <div className="hero-card">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children}
      </div>
    </main>
  );
}

function BackButton() {
  const navigate = useNavigate();
  return <button className="back-button" onClick={() => navigate(-1)}><ArrowLeft size={18} /> Back</button>;
}

function HomePage() {
  return (
    <Page title="Find Your Forza" subtitle="Find the cars that fit how you actually drive.">
      <div className="button-stack">
        <ButtonLink to="/quiz">Take the Driver Style Quiz</ButtonLink>
        <ButtonLink to="/style-finder">Find Cars in Your Style</ButtonLink>
        <ButtonLink to="/cars">Car Database</ButtonLink>
      </div>
    </Page>
  );
}

const quizQuestions = [
  {
    question: "How do you usually attack a corner?",
    answers: [
      { text: "Brake early and focus on exit speed", styles: ["Stable Aggressor", "Power Addict"] },
      { text: "Brake late and rotate the car on entry", styles: ["Trail Braker", "Rotation Hunter"] },
      { text: "Carry as much speed as possible through the corner", styles: ["Momentum Driver", "Technical Driver"] },
      { text: "I just send it and correct the car later", styles: ["Chaos Driver"] },
    ],
  },
  {
    question: "What matters most in a car?",
    answers: [
      { text: "Acceleration", styles: ["Power Addict", "Stable Aggressor"] },
      { text: "Grip", styles: ["Grip King", "Meta Chaser"] },
      { text: "Rotation", styles: ["Rotation Hunter", "Trail Braker"] },
      { text: "Fun factor", styles: ["Chaos Driver"] },
    ],
  },
  {
    question: "What handling problem bothers you the most?",
    answers: [
      { text: "Understeer", styles: ["Rotation Hunter", "Trail Braker"] },
      { text: "Oversteer", styles: ["Grip King", "Stable Aggressor"] },
      { text: "Slow acceleration", styles: ["Power Addict"] },
      { text: "Lack of dirt stability", styles: ["Rally Specialist"] },
    ],
  },
  {
    question: "Your ideal car feels...",
    answers: [
      { text: "Planted but still able to rotate", styles: ["Stable Aggressor"] },
      { text: "Light and precise", styles: ["Momentum Driver", "Technical Driver"] },
      { text: "Powerful and aggressive", styles: ["Power Addict"] },
      { text: "Loose and wild", styles: ["Chaos Driver"] },
    ],
  },
  {
    question: "Which race type do you prefer?",
    answers: [
      { text: "Road racing", styles: ["Stable Aggressor", "Grip King"] },
      { text: "Street racing", styles: ["Power Addict", "Stable Aggressor"] },
      { text: "Touge / technical roads", styles: ["Rotation Hunter", "Trail Braker"] },
      { text: "Rally / dirt", styles: ["Rally Specialist"] },
    ],
  },
  {
    question: "When a car starts moving around mid-corner...",
    answers: [
      { text: "I hate it", styles: ["Grip King"] },
      { text: "A little movement is fun", styles: ["Stable Aggressor", "Rotation Hunter"] },
      { text: "I want it almost drifting", styles: ["Chaos Driver"] },
      { text: "I correct it smoothly and keep momentum", styles: ["Technical Driver", "Momentum Driver"] },
    ],
  },
  {
    question: "What kind of car do you usually trust most?",
    answers: [
      { text: "Classic race cars", styles: ["Stable Aggressor"] },
      { text: "Lightweight handling cars", styles: ["Momentum Driver", "Technical Driver"] },
      { text: "High horsepower builds", styles: ["Power Addict"] },
      { text: "Whatever is fastest online", styles: ["Meta Chaser"] },
    ],
  },
  {
    question: "How do you want the rear of the car to behave?",
    answers: [
      { text: "Stay planted almost all the time", styles: ["Grip King"] },
      { text: "Help rotate the car when I use throttle", styles: ["Rotation Hunter", "Stable Aggressor"] },
      { text: "Slide a lot", styles: ["Chaos Driver"] },
      { text: "Stay predictable on dirt and bumps", styles: ["Rally Specialist"] },
    ],
  },
  {
    question: "What makes a car feel slow to you?",
    answers: [
      { text: "Weak acceleration", styles: ["Power Addict"] },
      { text: "Bad corner speed", styles: ["Momentum Driver"] },
      { text: "Bad braking", styles: ["Trail Braker"] },
      { text: "Not being competitive", styles: ["Meta Chaser"] },
    ],
  },
  {
    question: "Which phrase sounds most like you?",
    answers: [
      { text: "I want it planted, fast, and aggressive", styles: ["Stable Aggressor"] },
      { text: "I want maximum lap time", styles: ["Meta Chaser", "Grip King"] },
      { text: "I want the car to rotate exactly when I ask", styles: ["Rotation Hunter", "Trail Braker"] },
      { text: "I want to have fun even if it is slower", styles: ["Chaos Driver"] },
    ],
  },
];

function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  function answerQuestion(styles: string[]) {
    const newScores = { ...scores };
    styles.forEach((style) => {
      newScores[style] = (newScores[style] || 0) + 1;
    });
    setScores(newScores);
    if (currentQuestion + 1 >= quizQuestions.length) setFinished(true);
    else setCurrentQuestion(currentQuestion + 1);
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setScores({});
    setFinished(false);
  }

  if (finished) {
    const results = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topStyle = results[0]?.[0] ?? "Stable Aggressor";
    const recommendedCars = getRecommendedCars(topStyle);

    return (
      <Page title="Your Driver Style" subtitle={`Primary Style: ${topStyle}`}>
        <div className="car-grid">
          {results.slice(0, 5).map(([style, score]) => (
            <article className="car-card" key={style}>
              <h2>{style}</h2>
              <p>Score: {score}</p>
            </article>
          ))}
        </div>
        <h2 className="section-title">Recommended Cars</h2>
        <div className="car-grid">
          {recommendedCars.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
        <div className="button-stack">
          <ButtonLink to={`/style-finder/${slug(topStyle)}`}>Browse More Cars For This Style</ButtonLink>
          <button className="gold-button" onClick={restartQuiz}>Retake Quiz</button>
          <BackButton />
        </div>
      </Page>
    );
  }

  const question = quizQuestions[currentQuestion];
  return (
    <Page title="Driver Style Quiz" subtitle={`Question ${currentQuestion + 1} of ${quizQuestions.length}`}>
      <div className="info-card">{question.question}</div>
      <div className="button-stack">
        {question.answers.map((answer) => (
          <button key={answer.text} className="gold-button" onClick={() => answerQuestion(answer.styles)}>{answer.text}</button>
        ))}
        <BackButton />
      </div>
    </Page>
  );
}

function CarCard({ car }: { car: Car }) {
  return (
    <article className="car-card">
      <div className="car-topline"><span>{car.year}</span><span>{car.classLetter} {car.pi}</span></div>
      <h2>{car.name}</h2>
      <h3>{car.make}</h3>
      <p>{car.type}</p>
      <div className="tag-row">{car.styles.map((s) => <span key={s}>{s}</span>)}</div>
      <small>{car.collection}{car.addOns ? ` • ${car.addOns}` : ""}</small>
      <Link className="mini-button" to={getCarUrl(car)}>View Car</Link>
    </article>
  );
}

function CarDetailPage() {
  const { carId } = useParams();
  const car = cars.find((item) => item.id === carId);
  if (!car) {
    return <Page title="Car Not Found" subtitle="That car is not in the database yet."><BackButton /></Page>;
  }
  const similarCars = getSimilarCars(car);
  return (
    <Page title={`${car.year} ${car.make}`} subtitle={car.name}>
      <div className="detail-card">
        <div>
          <h2>Car Info</h2>
          <p><strong>Type:</strong> {car.type}</p>
          <p><strong>Class:</strong> {car.classLetter} {car.pi}</p>
          <p><strong>Country:</strong> {car.country}</p>
          <p><strong>Collection:</strong> {car.collection}</p>
          {car.addOns && <p><strong>Add-Ons:</strong> {car.addOns}</p>}
        </div>
        <div>
          <h2>Driving Fit</h2>
          <p><strong>Road Bias:</strong> {car.roadBias}/10</p>
          <p><strong>Dirt Bias:</strong> {car.dirtBias}/10</p>
          <div className="tag-row">{car.styles.map((style) => <span key={style}>{style}</span>)}</div>
        </div>
      </div>
      <h2 className="section-title">Similar Cars</h2>
      <div className="car-grid">{similarCars.map((similarCar) => <CarCard key={similarCar.id} car={similarCar} />)}</div>
      <BackButton />
    </Page>
  );
}

function ManufacturerButtons({ basePath, filteredCars = cars }: { basePath: string; filteredCars?: Car[] }) {
  const makes = [...new Set(filteredCars.map((c) => c.make))].sort();
  return <div className="button-grid">{makes.map((make) => <ButtonLink key={make} to={`${basePath}/${slug(make)}`}>{make}</ButtonLink>)}</div>;
}

function CarDatabasePage() {
  return <Page title="Car Database" subtitle="Choose a manufacturer."><ManufacturerButtons basePath="/cars" /><BackButton /></Page>;
}

function ManufacturerCarsPage() {
  const { manufacturer } = useParams();
  const make = titleFromSlug(manufacturer);
  const filtered = cars.filter((c) => slug(c.make) === manufacturer);
  return (
    <Page title={`${make} Cars`} subtitle={`${filtered.length} cars in the starter database.`}>
      <div className="car-grid">{filtered.map((car) => <CarCard key={car.id} car={car} />)}</div>
      <BackButton />
    </Page>
  );
}

function StyleFinderPage() {
  return (
    <Page title="Find Cars in Your Style" subtitle="Choose the driving style that fits you best.">
      <div className="button-grid">{driverStyles.map((style) => <ButtonLink key={style.name} to={`/style-finder/${slug(style.name)}`}>{style.name}</ButtonLink>)}</div>
      <BackButton />
    </Page>
  );
}

function StyleManufacturersPage() {
  const { style } = useParams();
  const styleName = titleFromSlug(style) as DriverStyle;
  const filtered = cars.filter((c) => c.styles.includes(styleName));
  return (
    <Page title={styleName} subtitle="Choose a manufacturer with cars matching this style.">
      <ManufacturerButtons basePath={`/style-finder/${style}`} filteredCars={filtered} />
      <BackButton />
    </Page>
  );
}

function StyleManufacturerCarsPage() {
  const { style, manufacturer } = useParams();
  const styleName = titleFromSlug(style) as DriverStyle;
  const make = titleFromSlug(manufacturer);
  const filtered = cars.filter((c) => c.styles.includes(styleName) && slug(c.make) === manufacturer);
  return (
    <Page title={`${styleName}: ${make}`} subtitle={`${filtered.length} matching cars.`}>
      <div className="car-grid">{filtered.map((car) => <CarCard key={car.id} car={car} />)}</div>
      <BackButton />
    </Page>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/cars" element={<CarDatabasePage />} />
      <Route path="/cars/:manufacturer" element={<ManufacturerCarsPage />} />
      <Route path="/car/:carId" element={<CarDetailPage />} />
      <Route path="/style-finder" element={<StyleFinderPage />} />
      <Route path="/style-finder/:style" element={<StyleManufacturersPage />} />
      <Route path="/style-finder/:style/:manufacturer" element={<StyleManufacturerCarsPage />} />
    </Routes>
  );
}
