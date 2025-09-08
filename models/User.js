import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';

export class User extends Model {}

User.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  namename: { type: DataTypes.STRING(100), allowNull: false },
  password: { type: DataTypes.STRING(200), allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'employee'), allowNull: false, defaultValue: 'employee' },
}, {
  sequelize,
  tableName: 'users',
});
