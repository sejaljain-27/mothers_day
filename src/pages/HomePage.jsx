import { Hero } from "../components/Hero";
import { useNavigate } from "react-router-dom";

export function HomePage({ blob1Ref, blob2Ref }) {
  const navigate = useNavigate();

  const handleEnter = () => {
    navigate("/mothers");
  };

  return <Hero blob1Ref={blob1Ref} blob2Ref={blob2Ref} onEnter={handleEnter} />;
}
