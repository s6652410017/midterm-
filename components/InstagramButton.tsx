import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";

interface InstagramButtonProps {
  href: string;
}

export default function InstagramButton({ href }: InstagramButtonProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon icon={faInstagram} className="text-3xl text-pink-500" />
    </a>
  );
}
