import { Link } from 'react-router-dom';
import type { Game } from '../../types/models';
import { formatRating } from '../../utils/format';
import cardStyles from '../../styles/cards.module.css';

export const GameCard = ({ game }: { game: Game }) => (
  <article className={cardStyles.gameCard}>
    <div className={cardStyles.coverWrap}>
      <img src={game.coverImageUrl} alt={game.title} className={cardStyles.coverImage} />
      <span className={cardStyles.ratingBadge}>{formatRating(game.rating)}</span>
    </div>
    <div className={cardStyles.cardBody}>
      <div className={cardStyles.cardMetaRow}>
        <span>{game.releaseYear}</span>
        <span>{game.platforms.map((platform) => platform.name).join(' · ')}</span>
      </div>
      <h3>{game.title}</h3>
      <p>{game.description}</p>
      <div className={cardStyles.tagRow}>
        {game.genres.map((genre) => (
          <span key={genre.id} className={cardStyles.tag}>
            {genre.name}
          </span>
        ))}
      </div>
      <div className={cardStyles.cardActions}>
        <Link to={`/games/${game.slug}`} className={cardStyles.primaryLink}>
          Детальніше
        </Link>
        {game.downloadUrl && (
          <a href={game.downloadUrl} target="_blank" rel="noreferrer" className={cardStyles.secondaryLink}>
            Download
          </a>
        )}
      </div>
    </div>
  </article>
);
