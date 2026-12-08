<script lang="ts">
  const theme = new URLSearchParams(location.search).get('theme') === 'dark' ? 'dark' : 'light';
  let saved = $state('');
  let nameError = $state('');

  function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get('name') ?? '').trim().length < 3) {
      nameError = 'Enter at least 3 characters.';
      saved = '';
      return;
    }

    nameError = '';
    saved = [data.get('name'), data.get('category'), data.has('reminder') ? 'Reminder on' : 'Reminder off'].join(' · ');
  }
</script>

<main data-theme={theme}>
  <h1>Form controls</h1>
  <form class="ts-form" onsubmit={save} onreset={() => { nameError = ''; saved = ''; }}>
    <div class="ts-field">
      <label class="ts-field-label" for="name">Name</label>
      <input
        class="ts-input"
        id="name"
        name="name"
        required
        aria-invalid={nameError ? 'true' : undefined}
        aria-describedby={nameError ? 'name-help name-error' : 'name-help'}
      />
      <p class="ts-field-help" id="name-help">Use a short name you’ll recognize.</p>
      {#if nameError}
        <p class="ts-field-error" id="name-error" role="alert">{nameError}</p>
      {/if}
    </div>
    <div class="ts-field">
      <label class="ts-field-label" for="notes">Notes</label>
      <textarea class="ts-input" id="notes" name="notes" rows="3"></textarea>
    </div>
    <div class="ts-field">
      <label class="ts-field-label" for="category">Category</label>
      <select class="ts-select" id="category" name="category">
        <option>Home</option>
        <option>Work</option>
      </select>
    </div>
    <label class="ts-checkbox-label">
      <input class="ts-checkbox" type="checkbox" name="reminder" />
      Send a reminder
    </label>
    <div class="ts-form-actions">
      <button class="ts-button" type="submit">Save</button>
      <button class="ts-button ts-button--secondary" type="reset">Reset</button>
      <button class="ts-button ts-button--danger" type="button" disabled>Delete</button>
    </div>
  </form>
  <p role="status">{saved}</p>
</main>

<style>
  main {
    box-sizing: border-box;
    min-height: 100dvh;
    padding: 1.5rem;
    color: var(--ts-text);
    background: var(--ts-surface);
    font-family: var(--ts-font);
  }

  form {
    max-width: 24rem;
  }
</style>
