import type { ReactNode } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import "./OptionCard.css";

export interface OptionCardProps {
  title: string;
  thumbnail?: string | ReactNode;
  route: string;
}

function isImageUrl(value: string): boolean {
  return /^(https?:\/\/|\/|\.\/|\.\.\/|data:image)/.test(value);
}

function renderThumbnail(thumbnail: OptionCardProps["thumbnail"]) {
  if (thumbnail === undefined || thumbnail === null) return null;
  if (typeof thumbnail === "string" && isImageUrl(thumbnail)) {
    return <img className="option-card__image" src={thumbnail} alt="" />;
  }
  return <span className="option-card__glyph">{thumbnail}</span>;
}

export default function OptionCard({ title, thumbnail, route }: OptionCardProps) {
  const navigate: NavigateFunction = useNavigate();

  const isBlank = thumbnail === undefined || thumbnail === null;

  return (
    <button
      type="button"
      className={`option-card${isBlank ? " option-card--blank" : ""}`}
      onClick={() => navigate(route)}
    >
      <span className="option-card__thumbnail">{renderThumbnail(thumbnail)}</span>
      <span className="option-card__title">{title}</span>
    </button>
  );
}
