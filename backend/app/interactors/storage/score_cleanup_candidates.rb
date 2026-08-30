# frozen_string_literal: true

module Storage
  class ScoreCleanupCandidates
    include Interactor

    def call
      context.candidates ||= Hash.new { |hash, key| hash[key] = [] }
      context.scored_candidates = context.candidates.transform_values do |files|
        unique_files = files.uniq(&:id).sort_by(&:size_bytes).reverse
        { files: unique_files, score: unique_files.sum(&:size_bytes).to_f / 1.megabyte }
      end
    end
  end
end
