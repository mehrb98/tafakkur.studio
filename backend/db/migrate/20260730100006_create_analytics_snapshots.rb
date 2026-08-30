# frozen_string_literal: true

class CreateAnalyticsSnapshots < ActiveRecord::Migration[8.1]
  def change
    create_table :analytics_snapshots do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :social_account, foreign_key: true
      t.references :publication, foreign_key: true
      t.string :platform, null: false
      t.date :metric_date, null: false
      t.bigint :views, null: false, default: 0
      t.bigint :watch_time_seconds, null: false, default: 0
      t.bigint :likes, null: false, default: 0
      t.bigint :comments_count, null: false, default: 0
      t.bigint :shares, null: false, default: 0
      t.bigint :followers, null: false, default: 0
      t.decimal :engagement_rate, precision: 10, scale: 4, null: false, default: 0
      t.jsonb :raw, null: false, default: {}
      t.timestamps
    end
    add_index :analytics_snapshots, %i[organization_id platform metric_date publication_id social_account_id], unique: true, name: "index_analytics_snapshots_uniqueness"
  end
end
