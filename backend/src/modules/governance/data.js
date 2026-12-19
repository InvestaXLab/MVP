const PROPOSALS = [
  {
    id: "RM-001",
    title: "Lower the rmUSD LTV from 70% to 65%",
    description:
      "Tighten the maximum mint against RMWA. The change would reduce capacity on every open line and widen the distance to liquidation.",
    openingFor: 64,
    openingAgainst: 21,
    status: "active",
  },
];

function findProposal(id) {
  return PROPOSALS.find(function match(item) {
    return item.id === id;
  });
}

module.exports = { PROPOSALS, findProposal };
