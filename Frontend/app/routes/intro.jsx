import './intro.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

const Intro = () => {
	const navigate = useNavigate();
	const [showSplash, setShowSplash] = useState(true);
	const [currentSlide, setCurrentSlide] = useState(0);

	useEffect(() => {
		// Hide splash screen after 2 seconds
		const timer = setTimeout(() => {
			setShowSplash(false);
		}, 2000);

		return () => clearTimeout(timer);
	}, []);

	const slides = [
		{
			image: "/Onboarding/iphone.png",
			title: "Make connections with musicians",
			className: "iphone15Icon"
		},
		{
			image: "/Onboarding/iphone12.png",
			title: "Post requests",
			className: "iphone12Pro"
		},
		{
			image: "/Onboarding/iphone15.png",
			title: "Find the right service for you",
			className: "iphone15Pro"
		}
	];

	const handlePrevious = () => {
		setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
	};

	const handleNext = () => {
		setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
	};

	if (showSplash) {
		return (
			<div className="splash-container">
				<img 
					src="/Onboarding/lineup-logo-purple.png" 
					alt="LineUp Logo" 
					className="splash-logo"
				/>
			</div>
		);
	}

  	return (
    		<div className="introContainer fade-in">
      			<div className="arrowUpCircleParent">
        				<img 
							className="arrowUpCircleIcon" 
							src="/Onboarding/arrow-up-circle.svg" 
							alt="Previous" 
							onClick={handlePrevious}
							style={{ cursor: 'pointer' }}
						/>
        				<div className="introCarousel">
          					<div className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
            						<img className="iphone15Icon" src={slides[0].image} alt={slides[0].title} />
            						<b className="makeConnectionsWith">{slides[0].title}</b>
          					</div>
          					<div className={`slide ${currentSlide === 1 ? 'active' : ''}`}>
            						<div className="iphone12ProWrapper">
              							<img className="iphone12Pro" src={slides[1].image} alt={slides[1].title} />
            						</div>
            						<b className="postRequests">{slides[1].title}</b>
          					</div>
          					<div className={`slide ${currentSlide === 2 ? 'active' : ''}`}>
            						<img className="iphone15Pro" src={slides[2].image} alt={slides[2].title} />
            						<b className="postRequests">{slides[2].title}</b>
          					</div>
        				</div>
        				<img 
							className="arrowUpCircleIcon" 
							src="/Onboarding/arrow-up-circle.svg" 
							alt="Next" 
							onClick={handleNext}
							style={{ cursor: 'pointer' }}
						/>
      			</div>
      			<div className="introPagination">
        				<div className={currentSlide === 0 ? 'introDotActive' : 'introDot'} />
        				<div className={currentSlide === 1 ? 'introDotActive' : 'introDot'} />
        				<div className={currentSlide === 2 ? 'introDotActive' : 'introDot'} />
      			</div>
      			<button onClick={() => navigate('/login')} className="introButton">Get started!</button>
    		</div>);
};

export default Intro;
