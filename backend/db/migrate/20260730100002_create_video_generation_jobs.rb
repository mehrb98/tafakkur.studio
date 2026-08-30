# frozen_string_literal: true

class CreateVideoGenerationJobs < ActiveRecord::Migration[8.1]
  def change
    create_table :video_generation_jobs do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :video, null: false, foreign_key: true
      t.string :status, null: false, default: "queued"
      t.jsonb :request_payload, null: false, default: {}
      t.jsonb :result_payload, null: false, default: {}
      t.text :error_message
      t.datetime :started_at
      t.datetime :finished_at
      t.timestamps
    end
  end
end
