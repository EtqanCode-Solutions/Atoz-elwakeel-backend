import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';
import { User } from './User.js';
import { DesignRequest } from './DesignRequest.js';

export class RequestComment extends Model {}

RequestComment.init({
  id:         { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  requestId:  { type: DataTypes.INTEGER, allowNull: false, field: 'request_id' },
  authorId:   { type: DataTypes.INTEGER, allowNull: false, field: 'author_id' },
  body:       { type: DataTypes.TEXT, allowNull: false },
}, {
  sequelize,
  tableName: 'request_comments',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
  underscored: true,
});

DesignRequest.hasMany(RequestComment, { foreignKey: 'request_id', as: 'comments', onDelete: 'CASCADE' });
RequestComment.belongsTo(DesignRequest, { foreignKey: 'request_id', as: 'request' });

User.hasMany(RequestComment, { foreignKey: 'author_id', as: 'authoredComments' });
RequestComment.belongsTo(User, { foreignKey: 'author_id', as: 'author' });
