import {Component} from 'react'

import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatch: {},
    recentMatches: [],
    isLoding: true,
  }

  componentDidMount() {
    this.getTeamList()
  }

  getTeamList = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedLatestMatch = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }

    const updatedRecentMatches = data.recent_matches.map(matche => ({
      umpires: matche.umpires,
      result: matche.result,
      manOfTheMatch: matche.man_of_the_match,
      id: matche.id,
      date: matche.date,
      venue: matche.venue,
      competingTeam: matche.competing_team,
      competingTeamLogo: matche.competing_team_logo,
      firstInnings: matche.first_innings,
      secondInnings: matche.second_innings,
      matchStatus: matche.match_status,
    }))
    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatch: updatedLatestMatch,
      recentMatches: updatedRecentMatches,
      isLoding: false,
    })
  }

  render() {
    const {teamBannerUrl, latestMatch, recentMatches, isLoding} = this.state
    return (
      <div className="team-matches-container">
        {isLoding ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />
            <h1 className="latest-matches-heading">Latest Matches</h1>
            <LatestMatch matchDetails={latestMatch} />
            <ul className="match-cards-container">
              {recentMatches.map(match => (
                <MatchCard key={match.id} matchDetails={match} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}
export default TeamMatches
