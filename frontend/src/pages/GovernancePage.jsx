import { useQuery } from "@tanstack/react-query";
import { useConnection } from "wagmi";
import { apiGet, apiPost } from "../lib/api";

const FALLBACK = {
  id: "RM-001",
  title: "Lower the rmUSD LTV from 70% to 65%",
  description: "Tighten the maximum mint against RMWA.",
  forPct: 75,
  againstPct: 25,
  forVotes: 64,
  againstVotes: 21,
  ballots: 0,
  voted: false,
  status: "active",
};

export function GovernancePage() {
  const connection = useConnection();
  const address = connection.address || "";
  const query = useQuery({
    queryKey: ["proposals", address],
    queryFn: () => apiGet(`/governance/proposals${address ? `?address=${address}` : ""}`),
  });
  const proposal = query.data?.[0] || FALLBACK;

  async function vote(support) {
    const result = await apiPost(`/governance/proposals/${proposal.id}/vote`, { support, address });
    if (result.ok || result.status === 409) await query.refetch();
  }

  return (
    <>
      <header className="page-head">
        <div>
          <p className="eyebrow">Governance</p>
          <h1>Parameter votes</h1>
          <p className="lede">A change to LTV or the liquidation threshold reprices every open mint. Each address votes once.</p>
        </div>
      </header>
      <article className="proposal">
        <div className="proposal-top">
          <span className="pill is-live">{proposal.status === "active" ? "Active" : proposal.status}</span>
          <span className="asset-token">{proposal.id}</span>
        </div>
        <h2>{proposal.title}</h2>
        <p className="lede">{proposal.description}</p>
        <div className="vote-pair">
          <div>
            <div className="vote-meta">
              <span>For</span>
              <b>{proposal.forPct}%</b>
            </div>
            <div className="vote-bar" aria-hidden="true">
              <span style={{ width: `${proposal.forPct}%` }} />
            </div>
          </div>
          <div>
            <div className="vote-meta">
              <span>Against</span>
              <b>{proposal.againstPct}%</b>
            </div>
            <div className="vote-bar is-nay" aria-hidden="true">
              <span style={{ width: `${proposal.againstPct}%` }} />
            </div>
          </div>
        </div>
        <p className="note">
          {proposal.forVotes} for · {proposal.againstVotes} against
          {proposal.ballots ? ` · ${proposal.ballots} saved from this desk` : ""}
        </p>
        <div className="actions">
          <button
            type="button"
            className="btn"
            disabled={!address || proposal.voted}
            onClick={() => vote(true)}
          >
            {!address ? "Connect to vote" : proposal.voted ? "Vote recorded" : "Vote for"}
          </button>
          <button
            type="button"
            className="btn secondary"
            disabled={!address || proposal.voted}
            onClick={() => vote(false)}
          >
            Vote against
          </button>
        </div>
      </article>
    </>
  );
}
