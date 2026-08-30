# frozen_string_literal: true

module Storage
  class BuildRecommendation
    include Interactor

    def call
      context.recommendations = context.scored_candidates.filter_map do |category, candidate|
        files = candidate[:files]
        next if files.empty?
        context.organization.storage_cleanup_recommendations.create!(
          category: category, file_ids: files.map(&:id), total_bytes: files.sum(&:size_bytes),
          recommendation: category == :unused_renders ? "Archive unused render files" : "Delete unneeded files",
          score: candidate[:score], metadata: { file_count: files.size }
        )
      end
    end
  end
end
