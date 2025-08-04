module.exports = (req, res) => {
  const { email } = req.query;

  const offers = {
    "mohammad.faizkhan@publicissapient.com": {
      name: "Mohammad Faiz",
      model: "Jeep Compass",
      price: "$25,000",
      discount: "$1,500",
    },
    "demo@email.com": {
      name: "Demo User",
      model: "Dodge Challenger",
      price: "$35,000",
      discount: "$2,000",
    },
  };

  const offer = offers[email] || {
    name: "Guest",
    model: "Unknown",
    price: "N/A",
    discount: "N/A",
  };

  res.status(200).json(offer);
};
