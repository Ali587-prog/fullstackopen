personService
  .create(personObject)
  .then((returnedPerson) => {
    setPersons(persons.concat(returnedPerson))
    setNewName('')
    setNewNumber('')
    showMessage(`Added ${returnedPerson.name}`)
  })
  .catch((error) => {
    showMessage(
      error.response?.data?.error || 'Failed to add person',
      'error'
    )
  })
