async function fetchData(apiUrl,alias, id=null) {
    let query;
    if (!id) {
        query = `query MailId { inbox(mailbox:"${alias}") { id } }`
    } else {
        query = `query MailContent { message(mailbox:"${alias}", id:"${id}") { html } }`
    }

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify({ query }),
    });

    const data = await response.json();

    if (!id) {
        if (data.data.inbox.length === 0) {
            return null;
        }
        return data.data.inbox[0].id;
    }
    
    return data.data.message.html;
}

module.exports = fetchData;