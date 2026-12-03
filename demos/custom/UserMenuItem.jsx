import './UserMenuItem.css';

function UserMenuItem({ option }) {
  return (
    <div className="wx-cjjL7Yfc">
      <span className="wx-cjjL7Yfc avatar">&nbsp;</span>{' '}
      <span>{option.name}</span>
    </div>
  );
}

export default UserMenuItem;
