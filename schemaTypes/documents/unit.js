export default{
    name: 'unit',
    title: 'Unit',
    type: 'document',
    fields: [
        {
            name: 'name',
            description : 'Name of the unit (e.g., Meter, Kilogram)',
            title: 'Name',
            type: 'string',
            validation: Rule => Rule.required().error('Unit name is required')
        }
    ]
}