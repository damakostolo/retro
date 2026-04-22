import detailStyles from '../../styles/detail.module.css';

export const WishlistButton = ({
  active,
  onClick,
  disabled,
}: {
  active: boolean;
  onClick: () => Promise<void>;
  disabled?: boolean;
}) => (
  <button
    type="button"
    className={`${detailStyles.wishlistButton} ${active ? detailStyles.wishlistButtonActive : ''}`}
    onClick={() => void onClick()}
    disabled={disabled}
  >
    {active ? 'Видалити зі списку бажаного' : 'Додати до списку бажаного'}
  </button>
);
