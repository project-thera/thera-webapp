module JSONAPI
  class IncludeDirectives
    # jsonapi-resources 0.9 exposed this. Version 26 keeps the same tree and
    # dropped the helper. Authorization still walks the old include list.
    def model_includes
      model_includes_for(self[:include_related] || {})
    end

    private

    def model_includes_for(related)
      related.map do |name, directive|
        nested = model_includes_for(directive[:include_related] || {})
        nested.empty? ? name : { name => nested }
      end
    end
  end
end
