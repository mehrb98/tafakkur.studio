# frozen_string_literal: true

class CreatePublications < ActiveRecord::Migration[8.1]
  def change
    create_table :publications do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :video, null: false, foreign_key: true
      t.references :social_account, null: false, foreign_key: true
      t.references :social_channel, foreign_key: true
      t.string :platform, null: false
      t.string :status, null: false, default: "pending"
      t.string :external_publication_id
      t.string :title
      t.text :description
      t.datetime :published_at
      t.text :error_message
      t.jsonb :metadata, null: false, default: {}
      t.timestamps
    end
    add_index :publications, %i[organization_id status]
  end
end
