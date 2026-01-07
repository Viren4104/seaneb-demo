module.exports = (sequelize, Sequelize) => {
  const Otp = sequelize.define("otp", {
    email: {
      type: Sequelize.STRING,
      allowNull: false
    },
    otp: {
      type: Sequelize.STRING,
      allowNull: false
    },
    expiration_time: {
      type: Sequelize.DATE,
      allowNull: false
    },
    verified: {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    }
  });
  return Otp;
};