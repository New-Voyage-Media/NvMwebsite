import React, {
    useRef,
    useState,
    useCallback,
    forwardRef,
    useImperativeHandle
} from 'react';
import {
    ViewerApp,
    AssetManagerPlugin,
    GBufferPlugin,
    timeout,
    ProgressivePlugin,
    TonemapPlugin,
    FrameFadePlugin,
    GLTFAnimationPlugin,
    GroundPlugin,
    TemporalPlugin,
    SSAOPlugin,
    BloomPlugin,
    GammaCorrectionPlugin,
    SSRPlugin,
    AnisotropyPlugin,
    DiamondPlugin,
    mobileAndTabletCheck,

    addBasePlugins,
    ITexture, TweakpanelUiPlugin, AssetManagerBasicPopupPlugin, CanvasSnipperPlugin,

    IviewerPlugin,
    //Color, // Impoer Thre.js internal 
    //Texture, // Import THREE.js internal
} from 'webgi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/Sc';

function WebGI() {

    const canvasRef = useRef(null) //useed to ref the canval element

    // setting up the viewer
    const setupViewer = useCallback(async () => {

        {

            //initlize the viewer
            const viewer = new ViewerApp({
                canvas: canvasRef.current // refericing rhe canvas element that we created  

            })

            // adding plug ins 
            const manager = await viewer.addPlugin(AssetManagerPlugin)

            await addBasePlugins(viewer) // adds the base plugins
            await viewer.addPlugin(CanvasSnipperPlugin)

            // has to be be called once after all the plugins are added
            viewer.renderer.refreshPipeline() // refresh the render pipeline

            //adding the model fromt the path 

            await manager.addFromPath("scene-black.glb")//loading from the public folder 
        }
    }, []);

useEffect(() => {
    setupViewer();
}, []);

    return (

        <div id="webgi-canvas container">
            <canvas id="webgi-canvas" ref={canvasRef} />

        </div>
    );
}

export default WebGI;