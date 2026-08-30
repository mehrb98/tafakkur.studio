# frozen_string_literal: true

class CreateVideos < ActiveRecord::Migration[8.1]
  def change
    create_table :videos do |t|
      t.references :organization, null: false, foreign_key: true
      t.string :title, null: false
      t.text :description
      t.string :status, null: false, default: "draft"
      t.string :topic
      t.string :style
      t.string :language
      t.text :script
      t.jsonb :storyboard, null: false, default: {}
      t.jsonb :seo_metadata, null: false, default: {}
      t.string :tags, array: true, null: false, default: []
      t.string :category
      t.references :storage_file, foreign_key: true
      t.references :thumbnail_storage_file, foreign_key: { to_table: :storage_files }
      t.text :error_message
      t.string :generation_job_id
      t.datetime :published_at
      t.timestamps
    end
    add_index :videos, %i[organization_id status]
    add_index :videos, %i[organization_id created_at]
  end
end
