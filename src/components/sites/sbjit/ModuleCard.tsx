import Link from "next/link";
import "./ModuleGrid.css";

interface ModuleCardProps {
  title: string;
  image: string;
  href: string;
}

export default function ModuleCard({ title, image, href }: ModuleCardProps) {
  return (
    <div className="sbjit-col">
      <Link href={href} style={{ textDecoration: "none" }}>
        <div className="cards">
          <div className="card">
            <article>
              <h2>{title}</h2>
              <div className="pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={title} />
              </div>
            </article>
          </div>
        </div>
      </Link>
    </div>
  );
}
