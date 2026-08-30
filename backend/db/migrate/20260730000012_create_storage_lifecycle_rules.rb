# frozen_string_literal: true

class CreateStorageLifecycleRules < ActiveRecord::Migration[8.1]
  def change
    create_table :storage_lifecycle_rules do |t|
      t.references :organization, null: false, foreign_key: true, index: { unique: true }
      t.integer :temporary_retention_days, null: false, default: 7
      t.integer :failed_retention_days, null: false, default: 30
      t.integer :unused_archive_days, null: false, default: 90
      t.boolean :auto_apply, null: false, default: false
      t.timestamps
    end
  end
end
