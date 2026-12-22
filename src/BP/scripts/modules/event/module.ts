// Copyright (c) 2025 PhosXD

import {Dictionary} from '../../Shard/CONST';
import {ShardModule} from '../../Shard/module';
import CommandEnums from './commandEnums';


export interface Event {
    name: string,
    eventId: string,
    actors: Dictionary<{
        command: string,
    }>,
};


// Instantiate Module.
export const Module = new ShardModule(
    {
        id: 'event',
        displayName: {translate:'shard.event.displayName'},
        brief: {translate:'shard.event.brief'},
    },
    {
        enabledByDefault: false,
        childPaths: [
            'event/buttonPush',
            'event/entityDie',
            'event/explosion',
            'event/itemUse',
            'event/playerBreakBlock',
            'event/playerDimensionChange',
            'event/playerDropItem',
            'event/playerInteractWithBlock',
            'event/playerInteractWithEntity',
            'event/playerPlaceBlock',
            'event/playerSpawn',
            'cmd/addEvent',
            'cmd/editEvent',
            'cmd/eventVariables',
            'cmd/listEvents',
            'cmd/removeEvent',
            'form/edit',
        ],
        commandEnums: CommandEnums,
        extraDefaultPersisData: {
            events: {},
        },
    },
);