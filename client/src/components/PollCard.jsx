import { Link } from "react-router-dom";
import { BarChart3, Clock3, ArrowUpRight } from "lucide-react";

export default function PollCard({ poll }) {
  const closed = poll.isClosed || (poll.endsAt && new Date(poll.endsAt) < new Date());
  return <Link className="poll-card" to={`/poll/${poll.id}`}>
    <div className="poll-card-top"><span className={`status ${closed ? "closed" : "active"}`}><i/> {closed ? "Closed" : "Voting open"}</span><span className="card-date">{new Date(poll.createdAt).toLocaleDateString()}</span></div>
    <h3>{poll.question}</h3>
    {poll.description && <p>{poll.description}</p>}
    <div className="poll-card-bottom"><span><BarChart3 size={15}/>{poll.totalVotes} votes</span><span><Clock3 size={15}/>{poll.options.length} options</span><span className="card-arrow"><ArrowUpRight size={18}/></span></div>
  </Link>;
}
