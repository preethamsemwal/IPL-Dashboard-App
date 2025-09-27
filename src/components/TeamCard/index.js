import {Link} from 'react-router-dom'

import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, name, teamImageUrl} = teamDetails

  return (
    <Link to={`/team-matches/${id}`}>
      <li className="container">
        <img src={teamImageUrl} alt={name} className="image" />
        <div className="name">
          <p>{name}</p>
        </div>
      </li>
    </Link>
  )
}

export default TeamCard
