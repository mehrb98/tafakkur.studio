# frozen_string_literal: true

module Social
  module AdapterFactory
    ADAPTERS = {
      "youtube" => Youtube::Adapter, "tiktok" => Tiktok::Adapter, "instagram" => Instagram::Adapter,
      "linkedin" => Linkedin::Adapter, "facebook" => Facebook::Adapter, "x" => X::Adapter
    }.freeze
    module_function
    def for(platform)
      ADAPTERS.fetch(platform.to_s).new
    rescue KeyError
      raise ArgumentError, "Unsupported social platform: #{platform}"
    end
  end
end
