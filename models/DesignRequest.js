import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';
import { User } from './User.js';

export class DesignRequest extends Model {}

DesignRequest.init({
  id:           { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

  createdBy:    { type: DataTypes.INTEGER, allowNull: false, field: 'created_by' },
  assignedTo:   { type: DataTypes.INTEGER, allowNull: true,  field: 'assigned_to' },

  requestDate:  { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW, field: 'request_date' },
  material:     { type: DataTypes.STRING(120), allowNull: false },    // المادة
  details:      { type: DataTypes.TEXT, allowNull: false },           // التفاصيل
  idea:         { type: DataTypes.STRING(255), allowNull: true },     // الفكرة
  tagline:      { type: DataTypes.STRING(255), allowNull: true },     // الـ Tagline
  linkTree:     { type: DataTypes.STRING(500), allowNull: true, field: 'link_tree' }, // Link Tree
  reference:    { type: DataTypes.TEXT, allowNull: true },            // روابط مرجعية (رسّخ تنسيقها JSON string إذا حبيت)
  deadline:     { type: DataTypes.DATEONLY, allowNull: true },        // Deadline
  projectLink:  { type: DataTypes.STRING(500), allowNull: true, field: 'project_link' },

  status:       {
    type: DataTypes.ENUM('new','in_progress','needs_changes','done','canceled'),
    allowNull: false,
    defaultValue: 'new'
  },
  changesNote:  { type: DataTypes.TEXT, allowNull: true, field: 'changes_note' },
}, {
  sequelize,
  tableName: 'design_requests',
  underscored: true,
  indexes: [
    { fields: ['created_by'] },
    { fields: ['assigned_to'] },
    { fields: ['status'] },
    { fields: ['deadline'] },
  ],
  validate: {
    async deadlineAfterToday() {
      if (this.deadline && isNaN(Date.parse(this.deadline))) {
        throw new Error('صيغة Deadline غير صحيحة');
      }
    },
  },
});

// العلاقات
User.hasMany(DesignRequest, { foreignKey: 'created_by', as: 'myRequests' });
DesignRequest.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

User.hasMany(DesignRequest, { foreignKey: 'assigned_to', as: 'assignedRequests' });
DesignRequest.belongsTo(User, { foreignKey: 'assigned_to', as: 'assignee' });
