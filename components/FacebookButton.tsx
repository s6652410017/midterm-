import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF } from "@fortawesome/free-brands-svg-icons";

interface FacebookButtonProps {
  href: string;
}

export default function FacebookButton({ href }: FacebookButtonProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon icon={faFacebookF} className="text-3xl text-blue-600" />
    </a>
  );
}
