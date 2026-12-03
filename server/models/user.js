const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    userName: {
      allowNull: false,
      unique: true,
      type: DataTypes.STRING,
    },
    firstName: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    lastName: {
      allowNull: false,
      type: DataTypes.STRING,
    },
    email: {
      allowNull: false,
      unique: true,
      type: DataTypes.STRING,
      validate: {
        isEmail: true
      }
    },
    password: {
      allowNull: false,
      type: DataTypes.STRING
    },
    roleId: {
      allowNull: false,
      type: DataTypes.INTEGER,
      defaultValue: 2
    }
  }, {
    associate: (models) => {
        User.belongsTo(models.Role, {
          foreignKey: {
            name: 'roleId',
            allowNull: false
          }
        });
        User.hasMany(models.Document, {
          foreignKey: 'userId'
        });
    },

    hooks: {
      beforeCreate: (user) => {
        user.password = bcrypt.hashSync(user.password, 8);
      },
      beforeUpdate: (newUser) => {
        newUser.password = bcrypt.hashSync(newUser.password, 8);
      }
    },
    freezeTableName: true
  });
  User.prototype.validPassword = function validPassword(password) {
    return bcrypt.compareSync(password, this.password);
  };
  return User;
};
