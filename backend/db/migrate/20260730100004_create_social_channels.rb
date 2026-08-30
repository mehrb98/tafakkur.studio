# frozen_string_literal: true

class CreateSocialChannels < ActiveRecord::Migration[8.1]
  def change
    create_table :social_channels do |t|
      t.references :social_account, null: false, foreign_key: true
      t.references :organization, null: false, foreign_key: true
      t.string :name, null: false
      t.string :external_channel_id
      t.jsonb :metadata, null: false, default: {}
      t.timestamps
    end
  end
end
