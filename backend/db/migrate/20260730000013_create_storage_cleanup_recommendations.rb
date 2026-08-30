# frozen_string_literal: true

class CreateStorageCleanupRecommendations < ActiveRecord::Migration[8.1]
  def change
    create_table :storage_cleanup_recommendations do |t|
      t.references :organization, null: false, foreign_key: true
      t.string :category, null: false
      t.jsonb :file_ids, null: false, default: []
      t.bigint :total_bytes, null: false, default: 0
      t.string :recommendation, null: false
      t.string :status, null: false, default: "pending"
      t.float :score, null: false, default: 0
      t.jsonb :metadata, null: false, default: {}
      t.timestamps
    end
  end
end
