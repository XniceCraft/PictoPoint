<div class="mb-5 w-full">
    <label for="input-{{ $name }}" class="block mb-2 text-gray-700 font-medium text-sm">
        {{ $label }}{!! $helperRequired ? "<span class='text-red-600 text-xs ps-1'>(wajib)</span>" : '' !!}
    </label>
    <input type="{{ $type }}" {{ $pattern ? "pattern=".$pattern : "" }} id="input-{{ $name }}" name="{{ $name }}" class="block w-full bg-gray-50 border border-gray-300 rounded-lg text-sm p-2.5" value="{{ old($name, $value) }}" {{ $required ? "required" : "" }}>
</div>