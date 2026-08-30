# frozen_string_literal: true

module Storage
  class RunCleanupAnalysis
    include Interactor::Organizer

    organize DetectDuplicates, DetectUnusedRenders, DetectStaleTemporaryFiles, ScoreCleanupCandidates, BuildRecommendation
  end
end
